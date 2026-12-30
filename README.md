# NovaStack IT Solutions — Support Assistant

Customer support assistant with streaming chat, Zod-validated tools, structured ticket extraction, server-side Supabase persistence, and embedding similarity comparison.

## Assignment 2.1

- **Valid ticket response:** Sending a valid ticket (`category: "order"`, `urgent: true`, `summary: "Order KG-1001 delayed"`, `orderId: "KG-1001"`) to `POST /api/tickets` returns HTTP `201 Created` with `{ "id": 1 }` and saves the row in the `tickets` table with RLS enabled.
- **Invalid ticket response:** Sending an invalid ticket with `orderId: "12"` returns HTTP `400 Bad Request` with `{ "error": "Please check the ticket details." }` and does not save to the database.
- **Why the secret key must not be in the browser:** The Supabase secret key bypasses Row Level Security and grants full database access, so exposing it in browser code would allow anyone to read, modify, or delete all records.

## Assignment 2.3

- **Question:** Can I request a refund if my cloud hosting plan is canceled?

| Rank | Score | Label | Sentence |
|---:|---:|---|---|
| 1 | `<pending live run>` | Same meaning, different words (1) | Customers may get their money back after terminating a subscription. |
| 2 | `<pending live run>` | Same meaning, different words (2) | Pro-rated reimbursement is available when an annual contract ends early. |
| 3 | `<pending live run>` | Roman Urdu | Kya agar main hosting plan band kar doon to paise wapas mil sakte hain? |
| 4 | `<pending live run>` | Same words, different meaning (1) | Our hosting rack uses a refund-style cooling loop to recycle heat. |
| 5 | `<pending live run>` | Same words, different meaning (2) | The team plan includes a credit buffer rather than cash payouts. |
| 6 | `<pending live run>` | Completely different topic | The Lahore branch hosts a biryani lunch every Friday. |

- **Unexpected result:** Pending live execution of `scripts/try-embeddings.ts` with a `GEMINI_API_KEY` (no simulated or guessed scores are recorded).
- **Roman Urdu sentence performance:** Pending live execution of `scripts/try-embeddings.ts` with a `GEMINI_API_KEY`.
