import { embedChunk, embedQuestion, similarity } from "../lib/embeddings";

const questionText = "Can I request a refund if my cloud hosting plan is canceled?";
const question = await embedQuestion(questionText);

const candidates = [
  {
    label: "Same meaning, different words (1)",
    title: "Billing Policy",
    text: "Customers may get their money back after terminating a subscription.",
  },
  {
    label: "Same meaning, different words (2)",
    title: "Refund Guide",
    text: "Pro-rated reimbursement is available when an annual contract ends early.",
  },
  {
    label: "Roman Urdu",
    title: "Support Note",
    text: "Kya agar main hosting plan band kar doon to paise wapas mil sakte hain?",
  },
  {
    label: "Same words, different meaning (1)",
    title: "Hardware Catalog",
    text: "Our hosting rack uses a refund-style cooling loop to recycle heat.",
  },
  {
    label: "Same words, different meaning (2)",
    title: "Engineering Log",
    text: "The team plan includes a credit buffer rather than cash payouts.",
  },
  {
    label: "Completely different topic",
    title: "Office Info",
    text: "The Lahore branch hosts a biryani lunch every Friday.",
  },
];

const results = await Promise.all(
  candidates.map(async (item) => {
    const chunk = await embedChunk(item.title, item.text);
    return {
      ...item,
      score: similarity(question, chunk),
    };
  }),
);

results.sort((a, b) => b.score - a.score);

console.log(`Question: ${questionText}\n`);
for (const row of results) {
  console.log(`${row.score.toFixed(3)} | [${row.label}] ${row.text}`);
}
