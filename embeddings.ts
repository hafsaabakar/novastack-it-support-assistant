import { getAiClient } from "./ai";

const EMBEDDING_MODEL = "gemini-embedding-2";
export const DIMENSIONS = 768;

async function embed(text: string) {
  const ai = getAiClient();
  const response = await ai.models.embedContent({
    model: EMBEDDING_MODEL,
    contents: text,
    config: { outputDimensionality: DIMENSIONS },
  });
  const values = response.embeddings?.[0]?.values;
  if (values?.length !== DIMENSIONS) {
    throw new Error("The embedding is missing or the wrong size");
  }
  return values;
}

export const embedQuestion = (question: string) =>
  embed(`task: search result | query: ${question}`);

export const embedChunk = (title: string, text: string) =>
  embed(`title: ${title} | text: ${text}`);

export function similarity(a: number[], b: number[]) {
  return a.reduce((sum, value, i) => sum + value * b[i], 0);
}
