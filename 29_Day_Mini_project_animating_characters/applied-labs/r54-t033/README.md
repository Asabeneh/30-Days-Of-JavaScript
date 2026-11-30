# Applied lab R54-T033 — search and sort composition (added activity)

> **Added activity.** This is *not* one of the original numbered exercises of Day 29.

## Goal
Combine a case-insensitive text query with a numeric sort on a small local dataset.

## Dataset (local)
Anna 10, Andy 2, Bob 7, Hannah 100, Dan 25, Cara 3.

## Contract and expected results
| Query | Sort | Expected |
| --- | --- | --- |
| *(empty)* | low→high | Andy 2, Cara 3, Bob 7, Anna 10, Dan 25, Hannah 100 |
| `an`, `AN`, `  An ` | low→high | Andy 2, Anna 10, Dan 25, Hannah 100 |
| `an` | high→low | Hannah 100, Dan 25, Anna 10, Andy 2 |
| `zzz` | any | no rows and the message `No matching characters` |

Numeric order matters: **2 comes before 10**. A plain `.sort()` would compare strings and give `10, 100, 2, 25`.

## Reference comparison
`reference.js` is a deliberately simple implementation (plain loops + insertion sort, no `filter`/`sort`). `check.mjs` compares `example.js` against it for 28 query/direction pairs and against a hand-written expected table.

## Run
```bash
npm install
npx playwright install chromium
node 29_Day_Mini_project_animating_characters/applied-labs/r54-t033/check.mjs
```
