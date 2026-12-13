// Your Wallet's One-Line Yelp Review of Your Spending
// Writes ONE line (1-199 characters): a tired wallet's Yelp-style
// review of its owner, to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Draft: "Two stars: this human spends too much money."
// Rating with no evidence. Revised to a wallet that itemises the
// damage only it witnessed: the 2 a.m. checkouts, the subscriptions
// unopened since spring, and a loyalty card outliving its shop.
const LINE =
  "★★☆☆☆ I hold receipts better than money now — nine 2 a.m. checkouts, three subscriptions unopened since spring, and a loyalty card for a shop that closed in 2019.";

const MAX_CHARS = 199;

function fail(message: string): never {
  throw new Error(message);
}

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    fail(`line must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) fail("line must be a single line");
  // Guard: the star rating opens the review, Yelp-style.
  if (!line.startsWith("★★☆☆☆")) fail("line must open with its stars");
  // Guard: the wallet's own evidence stays in.
  const lower = line.toLowerCase();
  if (!lower.includes("receipts better than money")) {
    fail("line must keep the receipts verdict");
  }
  if (!lower.includes("2 a.m. checkouts")) {
    fail("line must keep the 2 a.m. checkouts");
  }
  if (!lower.includes("closed in 2019")) {
    fail("line must keep the loyalty-card punchline");
  }
  // Second pass after running it: the exact counts are the
  // specificity that sells the voice, so guard them too.
  if (!lower.includes("nine 2 a.m.")) fail("line must keep nine checkouts");
  if (!lower.includes("three subscriptions")) {
    fail("line must keep three subscriptions");
  }
  if (!line.endsWith(".")) fail("line must end with a period");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  chmodSync(outPath, 0o644);
  console.log(`wrote ${line.length} chars to ${outPath}`);
}

main();
