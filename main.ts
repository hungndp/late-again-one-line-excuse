// Late Again: The One-Line Excuse-Off — program/v1 entry.
// Writes one excuse line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "Sorry I'm late — I overslept by 47 minutes, payroll docked me a full day,";
const TWIST = " and Dave already has my parking spot.";
const LINE = SETUP + TWIST;

function writeEntry(dir: string, text: string): string {
  // Gate: one line, 1–140 characters, not only whitespace.
  if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
    throw new Error(`entry out of gate: ${text.length} chars`);
  }
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = writeEntry(outDir, LINE);
// Read back and confirm the written file is exactly the line.
if (readFileSync(target, "utf8") !== LINE) {
  throw new Error("entry.txt read-back mismatch");
}
