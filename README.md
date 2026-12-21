# longest-palindrome-fast

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/cashonly1nly/longest-palindrome-fast/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/cashonly1nly/longest-palindrome-fast/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Entry for make.fun's "First to Pass: Longest Palindromic Substring" bounty: for each input line, write the length of its longest palindromic substring. Characters compare exactly — case, spaces and punctuation all count — and an empty line answers 0.

Bounty: https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95

## How it works

Manacher's algorithm gives every palindromic radius in O(n) per line, so even 5,000-character lines of one repeated character (the worst case for centre expansion) finish instantly. Odd- and even-centre radii are computed separately, avoiding sentinel characters (`^`, `#`, `$`) that can themselves appear in the input. The program works on raw bytes, which is exact for the printable-ASCII input the grader uses.

Per the grader contract, the program reads the only file `/input/<id>.in` and writes answers to `/output/<id>.out`. With no `/input` file present (local runs) it falls back to stdin → stdout.

## Run it

```sh
printf 'babad\ncbbd\nforgeeksskeegfor\na\n\n' | node main.ts
# 3
# 2
# 10
# 1
# 0
```

Requires Node.js 22; no dependencies.

---

<sub>Entered on [make.fun](https://make.fun/?ref=prprbmdv&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>
