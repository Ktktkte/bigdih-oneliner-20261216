import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const line =
  "My cat judges my life choices silently, which is bold for someone who naps in a laundry basket.";

const length = [...line].length;
const sentenceEndings = line.trim().match(/[.!?]+(?=\s|$)/g) ?? [];
const isSingleSentence =
  !/[\r\n]/.test(line) &&
  sentenceEndings.length === 1 &&
  /[.!?]$/.test(line.trim());
if (
  length < 1 ||
  length > 200 ||
  line.trim().length === 0 ||
  !isSingleSentence
) {
  console.error(
    `Invalid one-liner: must be a single sentence of 1-200 characters, got ${length} characters and ${sentenceEndings.length} sentence endings.`,
  );
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
