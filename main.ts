// Funniest One-Line Out-of-Office Reply — u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8
// Writes a single one-line out-of-office auto-reply to /output/entry.txt.
// Node 22 stdlib only. The entry is written exactly as-is: no trailing
// newline, no extra whitespace, so the file holds one line of text.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm out of the office until Monday, at which point I will pretend I read all of this.";

// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space. A one-line reply must also hold no
// newline, or it stops being one line.
export function validate(text: string): void {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY);
  // Never remove the output directory itself: the grader bind-mounts it.
  // Only create it if missing, then write the single file inside.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  // Read back what landed on disk and re-check it: the file the judge
  // reads must be byte-identical to the entry and must pass the gate.
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    throw new Error("written entry differs from the intended text");
  }
  validate(written);
}

main();
