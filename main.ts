// Friday 5 PM Hotfix — the sharpest one-line commit message.
//
// Writes exactly one line to <MAKEFUN_OUTPUT_DIR|/output>/entry.txt:
// the commit message a tired engineer would send for a Friday 5 PM
// production hotfix. Deterministic: the same bytes every run.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "fix: Friday deploy no longer deletes prod — sorry, again";

function selfCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 100) {
    throw new Error(`entry must be 1-100 characters, got ${chars}`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.split("\n").length !== 1) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  selfCheck(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("written file does not match the entry exactly");
  }
  selfCheck(written);
}

main();
