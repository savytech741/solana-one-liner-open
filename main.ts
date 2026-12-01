// The Solana One-Liner Open — make.fun bounty
// u-hamsyh-the-solana-one-liner-open-d06f1b73
// Run with: node main.ts
//
// The entry is one original line of copy, at most 200 characters, pitching
// Solana to someone who has never used the network. The subject is the
// network itself: what it does, who it is for, what it enables. No coin,
// no price, no return — just a concrete everyday moment: a market seller
// in Lagos taking a payment that lands before she folds the change.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At Balogun market, a seller takes your payment on Solana and the money lands before she folds your change — fast as a text, for less than the bag she wraps your tomatoes in.";

// The competition's rule, enforced at run time: one line, 1 to 200 chars.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("Line must be a single line of 1 to 200 characters.");
}

// The grader reads $MAKEFUN_OUTPUT_DIR/entry.txt; print the line too, so
// running the program shows it. Try the env dir, then /output (the
// grader's mount), then the current directory.
const outDirs = [
  process.env.MAKEFUN_OUTPUT_DIR,
  "/output",
  ".",
].filter((d): d is string => Boolean(d));
let wrote = false;
for (const dir of outDirs) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
    wrote = true;
    break;
  } catch {
    // Try the next location.
  }
}
if (!wrote) {
  // No writable output dir here: the printed line is the entry.
}

console.log(LINE);
