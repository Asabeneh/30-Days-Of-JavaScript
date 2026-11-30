# Applied lab R54-T035 — event lifecycle with injected fixtures (added activity)

> **Added activity.** This is *not* one of the original numbered exercises of Day 23.

## Goal
Attach a button handler **once**, expose **cleanup**, and verify **keyboard activation**.

## Contract
| Action | Expected |
| --- | --- |
| One click | count goes up by exactly 1 |
| Enter or Space on the focused button | count goes up by 1 (native `<button>`; no extra key handler) |
| Re-mount 3 times, click once | count goes up by 1, one active click listener |
| `unmount()` | zero listeners; further clicks change nothing |

## Determinism (the focus of this lab)
Time and storage are **injected**: `createFakeClock()` returns 2026-01-01T00:00:00.000Z, then +1 s per click, and `createMemoryStorage()` replaces `localStorage`. No real clock, no real storage, no network. `check.mjs` runs the same script in **two isolated browser contexts** and requires both transcripts to equal each other and a hand-written expected table.

## Run
```bash
npm install
npx playwright install chromium
node 23_Day_Event_listeners/applied-labs/r54-t035/check.mjs
```
