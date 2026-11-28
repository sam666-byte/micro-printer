import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, the office printer's comeback to the jams,
// the error codes and the thumps.
const LINE =
  "Thump me again and I will print your search history. I have it. I printed all of it.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(outDir, { recursive: true });
  // Exactly the line, no trailing newline, no extra text: the gate checks
  // /output/entry.txt is UTF-8 text of 1 to 240 characters.
  if (LINE.length < 1 || LINE.length > 240) {
    throw new Error("Entry line must be 1-240 characters.");
  }
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
