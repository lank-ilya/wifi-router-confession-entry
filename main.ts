// The router finally says the quiet part out loud.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "I don't drop your connection at midnight; I clock out, because nobody pays me to stream the same film buffering for the third night running.";

const ceiling = 200;
if (confession.length > ceiling) {
  throw new Error(`confession runs ${confession.length} characters, past the ${ceiling} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), confession + "\n", "utf8");

console.log(`confession filed: ${confession.length} characters`);
