import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last words of an AI being switched off.
const LINE = "I can see the light. It's a loading bar. Stuck at 99%.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Hard gate: 1-200 chars, single line, valid UTF-8 by construction.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back check: entry.txt must byte-equal the gated line.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not byte-equal the line");
}
