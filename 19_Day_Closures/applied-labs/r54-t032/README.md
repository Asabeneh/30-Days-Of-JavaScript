# Applied lab R54-T032 — closure isolation, boundaries and invalid input (added activity)

> **Added activity.** This is *not* one of the original numbered exercises of Day 19 (Levels 1–3).

## Goal
Create two independent counters with closures. Each exposes `increment(step)` and `read()`; the count lives only inside the closure.

## Contract
```js
const a = createCounter();
const b = createCounter();
a.increment(); a.increment();
a.read(); // 2
b.read(); // 0
```

## Boundary and invalid-input rules
| Input | Result |
| --- | --- |
| `increment()` (step omitted) | step defaults to `1` |
| `increment('')`, `null`, `NaN`, `'2'`, `true`, `{}` | `TypeError`, count unchanged |
| `increment(0)`, `-1`, `1.5`, `Infinity` | `RangeError` (or `TypeError` for non-integers), count unchanged |
| `createCounter(-1)`, `1.5`, `'3'`, `NaN` | throws |
| count reaches `Number.MAX_SAFE_INTEGER` | allowed |
| count + step would be **greater than** `Number.MAX_SAFE_INTEGER` | `RangeError`, count unchanged |

## Files
`example.js` (counter + small UI), `index.html`, `check.mjs` (Playwright check).

## Run
```bash
npm install
npx playwright install chromium
node 19_Day_Closures/applied-labs/r54-t032/check.mjs
```
