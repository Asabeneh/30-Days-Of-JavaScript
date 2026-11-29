# Applied lab R54-T031 — local chart dashboard (added activity)

> **Added activity.** This is *not* one of the original numbered exercises of Day 28.

## Goal
A tiny dashboard that switches between two supplied data series (A and B) **without duplicating DOM nodes**.

## Contract
| Case | Expected |
| --- | --- |
| Load page | Series A is shown (Asha 42, Ben 30, Chen 18) |
| Click **Series B** | Dara 55, Eli 25, Fay 10 |
| A → B → A | Original A values are restored exactly |
| Click **Empty** | Rows disappear and `No data to display` is shown |
| Many switches | The chart always has exactly one `<li>` per data row; existing `<li>` elements are reused |

## Files
- `example.js` — the dashboard (data is local, no network).
- `index.html` — page that loads it.
- `check.mjs` — Playwright check (starts a localhost server, launches/closes Chromium, fails on any console/page error).

## Run
```bash
npm install
npx playwright install chromium
node 28_Day_Mini_project_leaderboard/applied-labs/r54-t031/check.mjs
```
Open the lab by hand with `npx serve 28_Day_Mini_project_leaderboard/applied-labs/r54-t031`.
