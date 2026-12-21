// Longest palindromic substring length, one answer per input line.
//
// Grader contract (make.fun kit RULES.txt): read the only file
// /input/<id>.in and write answers to /output/<id>.out. Input is
// printable ASCII (codes 32-126), every line ends in LF (the last
// too), an empty line is a line whose answer is 0, and nothing after
// the final LF is a line. Characters compare exactly: case, spaces
// and punctuation all count. When /input holds no .in file (local
// runs), fall back to stdin -> stdout so the brief's form also works.
//
// Algorithm: Manacher's algorithm, O(n) per line, with the odd- and
// even-centre radii computed separately. That avoids the classic
// "^#...#$" sentinel transform, whose marker characters can occur
// in these lines and corrupt the result.

import { readFileSync, readdirSync, mkdirSync, writeFileSync } from "node:fs";

// Radii scratch space, grown on demand and reused across lines.
let radii = new Int32Array(1024);
function ensureRadii(n: number): Int32Array {
  if (radii.length < n) radii = new Int32Array(n);
  return radii;
}

// Longest palindromic substring length of buf[start..end).
// Works on raw bytes: the graded input is ASCII, so a byte is a
// character. Lines containing non-ASCII bytes are handled by the
// code-point path below instead.
function longestBytes(buf: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n <= 1) return n;
  const d = ensureRadii(n);
  let best = 1;

  // Odd-length palindromes: d[i] = radius count centred at i,
  // so the palindrome length is 2*d[i] - 1.
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }
  if (best === n) return best;

  // Even-length palindromes: d[i] = radius centred between i-1 and i,
  // so the palindrome length is 2*d[i].
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (best === n) return best;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }
  return best;
}

// Same Manacher pass over an array of code points, for the
// (ungraded) case of non-ASCII text arriving via stdin: surrogate
// pairs count as one character.
function longestCodePoints(cps: number[]): number {
  const n = cps.length;
  if (n <= 1) return n;
  const d = ensureRadii(n);
  let best = 1;

  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && cps[i - k] === cps[i + k]) k++;
    d[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }
  if (best === n) return best;

  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && cps[i - k - 1] === cps[i + k]) k++;
    d[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }
  return best;
}

function solve(data: Buffer): string {
  const answers: string[] = [];
  let start = 0;
  for (let i = 0; i <= data.length; i++) {
    const atEnd = i === data.length;
    if (!atEnd && data[i] !== 0x0a) continue;
    // A trailing LF ends the last line; the empty piece after it
    // is not a line. A final line without LF (local stdin only)
    // still counts.
    if (atEnd && start === data.length) break;
    let end = i;
    // Tolerate CRLF locally; graded input never contains CR.
    if (end > start && data[end - 1] === 0x0d) end--;

    let nonAscii = false;
    for (let j = start; j < end; j++) {
      if (data[j] >= 0x80) {
        nonAscii = true;
        break;
      }
    }
    if (nonAscii) {
      const text = data.toString("utf8", start, end);
      const cps = Array.from(text, (ch) => ch.codePointAt(0) as number);
      answers.push(String(longestCodePoints(cps)));
    } else {
      answers.push(String(longestBytes(data, start, end)));
    }
    start = i + 1;
  }
  return answers.length === 0 ? "" : answers.join("\n") + "\n";
}

function main(): void {
  let inputName: string | undefined;
  try {
    // Sorted so the choice is deterministic across the grader's
    // two runs (it promises exactly one .in file, but readdir
    // order itself is unspecified).
    inputName = readdirSync("/input")
      .sort()
      .find((name) => name.endsWith(".in"));
  } catch {
    inputName = undefined;
  }

  if (inputName !== undefined) {
    const data = readFileSync(`/input/${inputName}`);
    const outName = inputName.slice(0, -".in".length) + ".out";
    mkdirSync("/output", { recursive: true });
    writeFileSync(`/output/${outName}`, solve(data));
  } else {
    const data = readFileSync(0);
    process.stdout.write(solve(data));
  }
}

main();
