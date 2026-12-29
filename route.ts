import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAiClient, MODEL } from "@/lib/ai";

const ticketRequestSchema = z.object({
  message: z.string().trim().min(1).max(2000),
});

const ticketOutputSchema = z.object({
  category: z.enum(["hosting", "development", "security", "helpdesk", "other"]),
  urgent: z.boolean(),
  summary: z.string().min(1),
  ticketId: z.string().nullable(),
  serviceName: z
    .enum([
      "Web Development",
      "Cloud Hosting & DevOps",
      "Cybersecurity Audit",
      "IT Helpdesk Support",
    ])
    .nullable(),
  phone: z.string().nullable(),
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
      contents: `Extract a JSON support ticket for NovaStack IT Solutions in English.
Allowed keys:
- category: "hosting" | "development" | "security" | "helpdesk" | "other"
- urgent: boolean
- summary: string
- ticketId: string | null (null if absent)
- serviceName: "Web Development" | "Cloud Hosting & DevOps" | "Cybersecurity Audit" | "IT Helpdesk Support" | null
- phone: string | null (null if absent)

Never invent missing values.
Message: ${parsedReq.data.message}`,
      config: { responseMimeType: "application/json" },
    });

    const parsedJson = JSON.parse(response.text ?? "{}");
    const validated = ticketOutputSchema.safeParse(parsedJson);
    if (!validated.success) {
      return NextResponse.json({ error: "Could not validate ticket output" }, { status: 502 });
    }

    return NextResponse.json(validated.data);
  } catch (err) {
    console.error("[/api/ticket] Error:", err instanceof Error ? err.message : "Unknown error");
    return NextResponse.json({ error: "Ticket service unavailable. Please retry." }, { status: 502 });
  }
}
