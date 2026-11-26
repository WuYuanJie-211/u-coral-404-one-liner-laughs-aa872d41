# One-Liner Laughs

[![make.fun · u-coral-404-one-liner-laughs-aa872d41](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)
[![rank](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/WuYuanJie-211/u-coral-404-one-liner-laughs-aa872d41/rank.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)
[![reward](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/WuYuanJie-211/u-coral-404-one-liner-laughs-aa872d41/reward.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)

A single funny line, at most 200 characters, for the One-Liner Laughs bounty.

The line: a hotel bill with three escalating charges — $18 Wi-Fi, $12 water,
$0 for the cockroach — and the twist that the cockroach was a regular.

Run with plain Node (TypeScript stripped at runtime is not needed; the entry
is a single `main.ts` run via a TS-capable Node runner, writing directly to
`/output/entry.txt` with mode 0644).

## Verification

Run under `umask 077` and confirm exit 0, output mode 0644, and a
byte-identical re-run. The entry line is 106 characters, one line, well
under the 200-character gate.
