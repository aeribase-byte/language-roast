// One-Line Language Roast — entry program.
// Writes the single roast line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "TypeScript is JavaScript with a chaperone: it watches you type, judges every choice, and still lets the bug through at runtime.";

// The gate only accepts 1 to 160 characters, so refuse to write a bad line.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
