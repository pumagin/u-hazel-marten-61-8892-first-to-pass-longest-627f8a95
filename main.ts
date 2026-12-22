// Longest palindromic substring length, one answer per input line.
// Input lines are printable ASCII, so each character is exactly one byte
// and the whole computation can work directly on the raw file bytes.
// Characters are compared exactly: case, spaces and punctuation all count.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Manacher's algorithm: linear time even for a line of 5,000 equal bytes,
// where expanding around every centre would be quadratic and checking
// every substring cubic. Two radius arrays are kept:
//   odd[i]  = number of odd palindromes centred at i (longest is 2*odd[i]-1)
//   even[i] = number of even palindromes centred between i-1 and i
//             (longest is 2*even[i])
// `line` is a view into the file buffer; only bytes [start, start+length)
// belong to this line.
function longestPalindrome(
  data: Buffer,
  start: number,
  length: number,
  odd: Int32Array,
  even: Int32Array,
): number {
  if (length === 0) return 0;
  if (length === 1) return 1;
  let best = 1;

  // Odd-length palindromes. [left, right) is the rightmost-reaching
  // palindrome found so far; centres inside it inherit a lower bound
  // from their mirror centre instead of expanding from scratch.
  let left = 0;
  let right = 0;
  for (let i = 0; i < length; i++) {
    let radius = i < right ? Math.min(odd[left + right - 1 - i], right - i) : 1;
    while (
      i - radius >= 0 &&
      i + radius < length &&
      data[start + i - radius] === data[start + i + radius]
    ) {
      radius++;
    }
    odd[i] = radius;
    if (i + radius > right) {
      left = i - radius + 1;
      right = i + radius;
    }
    const len = 2 * radius - 1;
    if (len > best) {
      best = len;
      if (best === length) return best; // whole line; nothing can beat it
    }
  }

  // Even-length palindromes, same idea with the centre between bytes.
  left = 0;
  right = 0;
  for (let i = 0; i < length; i++) {
    let radius = i < right ? Math.min(even[left + right - i], right - i) : 0;
    while (
      i - radius - 1 >= 0 &&
      i + radius < length &&
      data[start + i - radius - 1] === data[start + i + radius]
    ) {
      radius++;
    }
    even[i] = radius;
    if (i + radius > right) {
      left = i - radius;
      right = i + radius;
    }
    const len = 2 * radius;
    if (len > best) {
      best = len;
      if (best === length) return best;
    }
  }

  return best;
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const names = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  const inputName = names[0];
  if (inputName === undefined) return;
  const data = readFileSync(join(inputDir, inputName));

  const answers: string[] = [];
  // Radius buffers are reused for every line; lines hold at most 5,000
  // bytes per the brief, but grow if a longer line ever shows up.
  let capacity = 5000;
  let odd = new Int32Array(capacity);
  let even = new Int32Array(capacity);

  let lineStart = 0;
  for (let i = 0; i <= data.length; i++) {
    const atEnd = i === data.length;
    if (!atEnd && data[i] !== 0x0a) continue;
    // A trailing LF terminates the last line; the empty piece after it
    // is not another line. Only a final piece with bytes (a file not
    // ending in LF, outside the brief) would still count as a line.
    if (atEnd && lineStart === data.length) break;
    const length = i - lineStart;
    if (length > capacity) {
      capacity = length;
      odd = new Int32Array(capacity);
      even = new Int32Array(capacity);
    }
    answers.push(String(longestPalindrome(data, lineStart, length, odd, even)));
    lineStart = i + 1;
  }

  mkdirSync(outputDir, { recursive: true });
  const outputName = inputName.slice(0, -3) + ".out";
  writeFileSync(
    join(outputDir, outputName),
    answers.length === 0 ? "" : answers.join("\n") + "\n",
  );
}

main();
