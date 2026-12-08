import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: warmer and more specific — the stranger feels seen, not just flattered.
const sentence =
  "You have the look of someone whose plants survive, whose friends save your voice notes, and whose worst days still end with dessert — and the world is quietly better for having you in it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
