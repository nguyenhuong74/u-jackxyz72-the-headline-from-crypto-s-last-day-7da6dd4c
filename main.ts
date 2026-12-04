import { mkdirSync, writeFileSync } from "node:fs";

// One front-page line for the morning crypto finally stopped moving.
const headline =
  "Bitcoin Finally Stable at $0 as 17 Years of Volatility End in Perfect Calm";

// The entry rules require one non-blank line of 1-200 characters.
// Counting code points (rather than UTF-16 units) keeps the check
// correct even if the headline ever gains an astral-plane character.
const MAX_HEADLINE_LENGTH = 200;

function validateHeadline(text: string): void {
  const characterCount = [...text].length;

  if (characterCount < 1 || characterCount > MAX_HEADLINE_LENGTH) {
    throw new Error(
      `Headline must be 1-${MAX_HEADLINE_LENGTH} characters; got ${characterCount}.`,
    );
  }

  if (text.trim().length === 0) {
    throw new Error("Headline must not be blank.");
  }

  if (/[\r\n]/.test(text)) {
    throw new Error("Headline must be a single line.");
  }
}

validateHeadline(headline);

// The grader reads /output/entry.txt; OUTPUT_DIR lets local runs
// redirect that same file elsewhere without changing the headline.
function resolveOutputPath(): string {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  return outputDir + "/entry.txt";
}

writeFileSync(resolveOutputPath(), headline, "utf8");
