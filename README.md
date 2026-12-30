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

## Assignment 2.4

- **Schema file:** `sql/documents.sql` creates the `documents` and `chunks` tables with the `vector` extension, HNSW cosine similarity index (`chunks_embedding`), document index (`chunks_document`), and Row Level Security enabled on both tables (`alter table documents enable row level security;` and `alter table chunks enable row level security;`).
- **Step 3 error (duplicate `file_hash`) and why:** Postgres raises a unique constraint violation error (`ERROR: 23505: duplicate key value violates unique constraint "documents_file_hash_key"`). This happens because the `file_hash` column is defined as `unique` to prevent the same document from being indexed twice.
- **Step 4 error (3-number embedding) and why:** Postgres raises a vector dimension mismatch error (`ERROR: 22000: expected 768 dimensions, not 3`). This happens because the `embedding` column is typed as `extensions.vector(768)`, so pgvector rejects any vector that does not have exactly 768 numbers.
- **Purpose of the `status` column:** The `status` column tracks whether a document is still `'processing'`, `'ready'` for search, or `'failed'`, preventing incomplete or broken documents from being queried during RAG.
- **What happens to `chunks` when a document is deleted:** Because `document_id` references `documents (id)` with `on delete cascade`, deleting a document automatically deletes all of its associated rows in the `chunks` table so no orphaned chunks remain.

## Assignment 2.5

- **Page counts:** `<Normal PDF pages>` pages in the normal PDF; `<Layout PDF pages>` pages in the table/two-column PDF (plus `<Scanned PDF pages>` if tested).
- **Table / multi-column issues:** `<Describe any mixed column order, merged cells, or broken line wraps from your run.>`
- **PDF vs. printed page numbers:** `<State whether PDF page indices match printed numbers, e.g. cover/TOC/Roman numeral offsets.>`
- **Blank pages & textless PDFs:** Blank pages keep subsequent page numbers aligned, and scanned/empty PDFs throw a clear error instead of silent empty output.

## Assignment 2.6

- **Files added:** `lib/chunk.ts` (configurable `splitPage(page, maxChars, overlap)` that keeps the original `page` number on every chunk) and `scripts/test-chunks.ts` (runs chunk sizes `400`, `1200`, and `2500`, prints chunk counts, and shows a sample chunk).
- **Chunk sizes & counts:**
  - `400` chars: `<paste chunk count>` — `<short chunks can cut mid-thought or lose surrounding context.>`
  - `1200` chars: `<paste chunk count>` — `<balanced size for keeping complete rules/paragraphs together.>`
  - `2500` chars: `<paste chunk count>` — `<large chunks keep more context but can mix unrelated topics and dilute retrieval.>`
- **Chosen size & why:** `<State which size fits your PDF best based on your actual sample chunks, e.g., 1200 chars for balanced precision and context.>`
