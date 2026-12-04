import { mkdirSync, writeFileSync } from "node:fs";

// One front-page line for the morning crypto finally stopped moving.
const headline =
  "Bitcoin Finally Stable at $0 as 17 Years of Volatility End in Perfect Calm";

const characterCount = [...headline].length;

if (characterCount < 1 || characterCount > 200) {
  throw new Error(
    `Headline must be 1-200 characters; got ${characterCount}.`,
  );
}

if (headline.trim().length === 0) {
  throw new Error("Headline must not be blank.");
}

if (/[\r\n]/.test(headline)) {
  throw new Error("Headline must be a single line.");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", headline, "utf8");
