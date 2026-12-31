import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAiClient, MODEL } from "@/lib/ai";

const ticketRequestSchema = z.object({
  message: z.string().trim().min(1).max(2000),
});

const ticketOutputSchema = z.object({
  category: z.enum(["order", "return", "product", "other"]),
  urgent: z.boolean(),
  summary: z.string().min(1).max(300),
  orderId: z.string().regex(/^KG-\d{4}$/).nullable(),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsedReq = ticketRequestSchema.safeParse(body);
  if (!parsedReq.success) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: `Extract a JSON support ticket in English.
Allowed keys:
- category: "order" | "return" | "product" | "other"
- urgent: boolean
- summary: string
- orderId: string matching KG-1001 or null
Never invent missing values.
Message: ${parsedReq.data.message}`,
      config: { responseMimeType: "application/json" },
    });

    const parsedJson = JSON.parse(response.text ?? "{}");
    const validated = ticketOutputSchema.safeParse(parsedJson);
    if (!validated.success) {
      return NextResponse.json({ error: "Could not validate ticket output" }, { status: 502 });
    }

    const origin = new URL(req.url).origin;
    const saveRes = await fetch(`${origin}/api/tickets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validated.data),
    });

    if (!saveRes.ok) {
      const errData = await saveRes.json().catch(() => ({}));
      return NextResponse.json(
        { error: errData.error ?? "Could not save the ticket." },
        { status: saveRes.status },
      );
    }

    const saved = await saveRes.json();
    return NextResponse.json({ ...validated.data, id: saved.id }, { status: 201 });
  } catch (err) {
    console.error("[/api/ticket] Error:", err instanceof Error ? err.message : "Unknown error");
    return NextResponse.json({ error: "Ticket service unavailable." }, { status: 502 });
  }
}
