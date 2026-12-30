## Assignment 2.5

- **Files added:** `lib/pdf.ts` (per-page PDF text extraction preserving page numbers across blank pages and throwing a clear error if no text is found) and `scripts/read-pdf.ts` (prints each page number and the first 200 characters).
- **Page counts:** Replace with exact counts after running `scripts/read-pdf.ts` on your normal PDF and your table/two-column PDF (and scanned PDF if tested).
- **Table / multi-column issues:** Note any out-of-order columns, merged cells, or broken line wraps observed in the output.
- **PDF vs. printed page numbers:** State whether the 1-based PDF page index matches any printed page numbers (e.g., cover pages, table of contents, or Roman numerals).
- **Edge cases handled:** Blank pages do not shift subsequent page numbers, and image-only/scanned PDFs return a clear error instead of silent empty output.
