import { extractPdfPages } from "../lib/pdf";

const filePath = process.argv[2];

if (!filePath) {
  console.error("Usage: npx tsx --env-file=.env.local --conditions=react-server scripts/read-pdf.ts <path-to-pdf>");
  process.exit(1);
}

try {
  const result = await extractPdfPages(filePath);
  console.log(`File: ${filePath} | Pages: ${result.pageCount}`);

  for (const p of result.pages) {
    const preview = p.text ? p.text.slice(0, 200) : "[Blank page - no text]";
    console.log(`Page ${p.page}: ${preview}`);
  }
} catch (err) {
  const message = err instanceof Error ? err.message : "Failed to read PDF";
  console.error(`Error: ${message}`);
  process.exit(1);
}
