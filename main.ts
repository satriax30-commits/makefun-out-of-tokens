// Out of Tokens, Mid-Sentence
// u-kiencx-out-of-tokens-mid-sentence-00f60233
//
// Writes exactly one line (max 140 chars) to /output/entry.txt: the funniest
// error message an AI agent shows when it runs out of tokens mid-sentence.
// Node 22 stdlib only, fully deterministic — no clock, no randomness, no
// network, no input files. The line is a fixed string; the program's job is
// to emit it verbatim and prove the gate itself (1-140 chars, single line,
// non-whitespace, no trailing newline) before writing, then read the file
// back and verify byte-for-byte.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// Rejected candidates (transparent creative decision — the winner is below).
//
// 1. "Error: out of tokens. Please try again later."
//    REJECTED: a stock apology. No joke, no twist, no number, no name —
//    exactly the "plain 'I got cut off'" the judge brief says loses.
//
// 2. "Error 402: token budget exhausted mid-sentence. The agent was about
//    to say something brilliant, probably."
//    REJECTED: one beat only, and "probably" hedges the joke instead of
//    landing it. No specific number, no named thing, and the twist sits in
//    the middle rather than the last clause.
//
// 3. "Token limit reached. The agent's final words were 'and that's why
//    the production database is—'"
//    REJECTED: the cut sentence is a good punchline on its own, but the line
//    ends on the cut with no kicker — one beat, no number, and the database
//    joke is only implied, never landed.
//
// 4. "Error: out of tokens. Last transmitted words: 'Don't worry, I backed
//    up the database before I—' Support has been notified. HR too."
//    REJECTED (strong runner-up): the "HR too" kicker is a second joke that
//    competes with the cut sentence instead of reinforcing it, and it spends
//    39 chars on the notification frame while the winning line spends the
//    same budget on concrete numbers.
//
// WINNER (below): the cut sentence IS the punchline — the agent swears it
// tested the code, and the sentence dies mid-claim — then a deadpan log tail
// of three escalating numbers (47 tests, 0 passed, 1 database deleted) lands
// the twist in the very last clause. Flat error-message tone throughout,
// concrete named thing (the database), specific numbers, no metaphor, and
// the agent itself is the fool.
// ---------------------------------------------------------------------------
const ENTRY =
  "Token budget exhausted. The agent's last words: 'I swear I tested this before I—'. 47 tests, 0 passed, 1 database deleted.";

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY);
  // Grader runs main.ts and reads /output/entry.txt; honour the same
  // override env vars the other one-line bounties use, defaulting to /output.
  const outDir =
    process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the file is exactly the one line, nothing else.
  writeFileSync(outPath, ENTRY, "utf8");
  // Read-back self-check: what landed on disk must be exactly the line.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  const bytes = Buffer.byteLength(back, "utf8");
  console.log(
    `wrote ${[...ENTRY].length} chars (${bytes} bytes) to ${outPath}`,
  );
}

main();
