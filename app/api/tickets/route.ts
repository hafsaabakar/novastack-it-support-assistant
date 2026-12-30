import { z } from "zod";
import { db } from "@/lib/db";

const newTicket = z.object({
  category: z.enum(["order", "return", "product", "other"]),
  urgent: z.boolean(),
  summary: z.string().trim().min(1).max(300),
  orderId: z.string().regex(/^KG-\d{4}$/).nullable(),
});

export async function POST(request: Request) {
  const body = newTicket.safeParse(await request.json().catch(() => null));
  if (!body.success) {
    return Response.json(
      { error: "Please check the ticket details." },
      { status: 400 },
    );
  }

  const { orderId, ...rest } = body.data;
  const { data, error } = await db
    .from("tickets")
    .insert({ ...rest, order_id: orderId })
    .select("id")
    .single();

  if (error) {
    console.error(error);
    return Response.json({ error: "Could not save the ticket." }, { status: 500 });
  }
  return Response.json({ id: data.id }, { status: 201 });
}

export async function GET() {
  const { data, error } = await db
    .from("tickets")
    .select("id, category, urgent, summary, order_id")
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) {
    console.error(error);
    return Response.json({ error: "Could not load tickets." }, { status: 500 });
  }
  return Response.json(data);
}
