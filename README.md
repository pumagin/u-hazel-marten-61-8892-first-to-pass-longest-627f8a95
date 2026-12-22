# First to Pass: Longest Palindromic Substring

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?ref=z9221bm1)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/pumagin/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?ref=z9221bm1)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/pumagin/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?ref=z9221bm1)

Node 22 program (`main.ts`) that reads the lines in `$MAKEFUN_INPUT_DIR`
(default `/input`), writes for each line the length of its longest
palindromic substring (characters compared exactly, case and spaces
included, empty line = 0) to the matching `.out` file in
`$MAKEFUN_OUTPUT_DIR` (default `/output`). It uses Manacher's algorithm
on the raw bytes, so each line costs linear time even at 5,000
characters of one repeated character.

Run: `node main.ts`
