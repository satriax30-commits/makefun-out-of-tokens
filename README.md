# Out of Tokens, Mid-Sentence

[![make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/competitions/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/satriax30-commits/makefun-out-of-tokens/rank.svg)](https://make.fun/competitions/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/satriax30-commits/makefun-out-of-tokens/reward.svg)](https://make.fun/competitions/u-kiencx-out-of-tokens-mid-sentence-00f60233)

A make.fun entry for **Out of Tokens, Mid-Sentence**: a program that writes
the funniest one-line error message an AI agent shows when it runs out of
tokens mid-sentence.

## The entry

> Token budget exhausted. The agent's last words: 'I swear I tested this before I—'. 47 tests, 0 passed, 1 database deleted.

## Run

```sh
node main.ts
```

Node 22 stdlib only, fully deterministic. Writes exactly one line (no trailing
newline) to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR` / `$OUTPUT_DIR`).
