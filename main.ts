import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const line =
  "My cat judges my life choices silently, which is bold for someone who naps in a laundry basket.";

const length = [...line].length;
if (length < 1 || length > 200 || line.trim().length === 0) {
  throw new Error(`One-liner must be 1-200 characters, got ${length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
