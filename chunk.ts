import type { Page } from "./pdf";

export type Chunk = { page: number; content: string };

export function splitPage(
  { page, text }: Page,
  maxChars = 1200,
  overlap = 200,
): Chunk[] {
  const chunks: Chunk[] = [];
  let start = 0;

  while (start < text.length) {
    let end = Math.min(start + maxChars, text.length);
    if (end < text.length) {
      const sentence = text.lastIndexOf(". ", end - 1);
      if (sentence > start + maxChars / 2) end = sentence + 1;
    }
    const content = text.slice(start, end).trim();
    if (content) chunks.push({ page, content });
    if (end === text.length) break;
    start = Math.max(0, end - overlap);
  }
  return chunks;
}
