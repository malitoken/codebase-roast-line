// One Line, No Mercy: Roast Your Codebase — one-line entry.
//
// Joke mechanism: it opens by denying the usual euphemism ("technical debt")
// and replaces it with a specific, recognizable artifact — the giant unowned
// utils.js everyone imports — then lands the turn: production is not just
// using it, it is permanently stuck with it, like a marriage nobody can exit.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This isn't technical debt — it's a 4,000-line utils.js that nobody owns, everybody imports, and production is legally married to.";
const MAX_CODE_POINTS = 180;

const length = [...LINE].length;
if (length < 1 || length > MAX_CODE_POINTS || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1-${MAX_CODE_POINTS} non-whitespace code points; got ${length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, "utf8");
chmodSync(outputPath, 0o644);
console.log(`Wrote ${length} code points to ${outputPath}: ${LINE}`);
