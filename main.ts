import * as fs from "node:fs";
import * as path from "node:path";

// A one-star review of Planet Earth, written as a tenant's complaint
// about a badly managed rental: the views are stunning, but gravity
// will not let you leave, the heating breaks every winter, and the
// landlord has never once answered.
const ENTRY =
  "One star. Stunning views, but gravity will not let me leave, the heating breaks every winter, and the landlord has never once answered.";

function main(): void {
  // The gate counts characters, not UTF-16 code units, so count code
  // points: an astral character (emoji, some punctuation) is one char
  // to the gate but two to String.length.
  const charCount = [...ENTRY].length;
  if (charCount === 0 || charCount > 159) {
    throw new Error(`entry must be 1-159 chars, got ${charCount}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // A review reads as one finished sentence: no leading/trailing
  // whitespace, at least one letter, and terminal punctuation.
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (!/[A-Za-z]/.test(ENTRY)) {
    throw new Error("entry must contain at least one letter");
  }
  if (!/[.!?]$/.test(ENTRY)) {
    throw new Error("entry must end with terminal punctuation");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });
  process.stdout.write(ENTRY + "\n");
  process.exit(0);
}

main();
