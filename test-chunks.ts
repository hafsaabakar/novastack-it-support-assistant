import { extractPdfPages } from "../lib/pdf";
import { splitPage } from "../lib/chunk";

const filePath = process.argv[2];
if (!filePath) {
  console.error("Usage: npx tsx --env-file=.env.local --conditions=react-server scripts/test-chunks.ts <path-to-pdf>");
  process.exit(1);
}

const sizes = [
  { max: 400, overlap: 60 },
  { max: 1200, overlap: 200 },
  { max: 2500, overlap: 300 },
];

const pdf = await extractPdfPages(filePath);
console.log(`File: ${filePath} | Total pages: ${pdf.pageCount}\n`);

for (const { max, overlap } of sizes) {
  const allChunks = pdf.pages.flatMap((page) => splitPage(page, max, overlap));
  console.log(`=== Size: ${max} (overlap: ${overlap}) -> ${allChunks.length} chunks ===`);
  const sample = allChunks[Math.floor(allChunks.length / 2)] ?? allChunks[0];
  if (sample) {
    console.log(`Sample (page ${sample.page}): ${sample.content.slice(0, 240)}...\n`);
  }
}
