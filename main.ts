// Small Refactor, 214 Files, One Line entry.
//
// Writes one single-line commit message to entry.txt in the output dir.
// The joke is the gap: the smallest possible refactor (renaming one
// variable) somehow touched 214 files, and the commit subject insists,
// deadpan, that spiritually it is still a one-line change.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// The one line. Gate contract: UTF-8 text, 1-140 characters, not only
// white space; the brief wants a single-line commit message, so no
// newline inside the line either.
const line =
  "refactor: rename one variable across 214 files; spiritually, a one-line change";

function main(): void {
  const text = line.trim();
  if (text.length < 1 || text.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("line must be a single line");
  }
  // Theme lock: it must read as a commit subject and name the scale of
  // the damage, or the joke (small refactor vs 214 files) collapses.
  if (!text.startsWith("refactor:") || !text.includes("214")) {
    throw new Error("line must be a refactor commit subject naming 214 files");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
}

main();
