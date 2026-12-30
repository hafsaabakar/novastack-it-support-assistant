import "server-only";
import { readFile } from "node:fs/promises";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

export type PdfPageText = {
  page: number;
  text: string;
};

export type ExtractedPdf = {
  pageCount: number;
  pages: PdfPageText[];
};

export async function extractPdfPages(filePath: string): Promise<ExtractedPdf> {
  const bytes = await readFile(filePath);
  const data = new Uint8Array(bytes);

  const doc = await getDocument({ data, useSystemFonts: true }).promise;
  const pageCount = doc.numPages;
  const pages: PdfPageText[] = [];
  let totalChars = 0;

  for (let pageNumber = 1; pageNumber <= pageCount; pageNumber++) {
    const page = await doc.getPage(pageNumber);
    const content = await page.getTextContent();
    const text = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();

    totalChars += text.length;
    pages.push({ page: pageNumber, text });
  }

  if (totalChars === 0) {
    throw new Error(
      "No extractable text found in PDF. This file may be a scanned image or empty document."
    );
  }

  return { pageCount, pages };
}
