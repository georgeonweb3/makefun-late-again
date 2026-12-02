// Late Again: Funniest One-Line Excuse — make.fun program/v1 entry (Node 22).
// Tournament winner (blind pairwise 5-0), extra-mile H2H winner: the
// freezer-keys ransom line. Writes the excuse to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// Brief gate: one line, under 160 characters (entry is 101, ASCII).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late - my neighbor's toddler hid my keys in the freezer again. The ransom was two biscuits.";

const MAX_CHARS = 159;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  const chars = [...text].length;
  if (chars > MAX_CHARS) throw new Error(`gate: ${chars} characters, must be under 160`);
  if (!text.toLowerCase().includes("late")) throw new Error("brief: excuse must own the lateness");
  // Boss-real guard: the excuse opens as an apology and ends on the ransom.
  if (!text.startsWith("Sorry I'm late")) throw new Error("brief: excuse must open as an apology");
  if (!text.endsWith("biscuits.")) throw new Error("brief: punch must land last");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
