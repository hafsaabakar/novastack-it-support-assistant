# NovaStack IT Solutions — Support Assistant

Customer support assistant with streaming chat, Zod-validated tools, structured ticket extraction, and server-side Supabase persistence.

## Assignment 2.1

- **Valid ticket response:** Sending a valid ticket (`category: "order"`, `urgent: true`, `summary: "Order KG-1001 delayed"`, `orderId: "KG-1001"`) to `POST /api/tickets` returns HTTP `201 Created` with `{ "id": 1 }` and saves the row in the `tickets` table with RLS enabled.
- **Invalid ticket response:** Sending an invalid ticket with `orderId: "12"` returns HTTP `400 Bad Request` with `{ "error": "Please check the ticket details." }` and does not save to the database.
- **Why the secret key must not be in the browser:** The Supabase secret key bypasses Row Level Security and grants full database access, so exposing it in browser code would allow anyone to read, modify, or delete all records.
