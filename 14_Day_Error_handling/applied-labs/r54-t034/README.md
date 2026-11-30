# Applied lab R54-T034 — exception boundary (added activity)

> **Added activity.** This is *not* one of the original numbered exercises of Day 14.

## Goal
Parse JSON so that a **syntax error** becomes a normal result, while **unrelated programmer errors still surface**.

## Contract
| Input | Result |
| --- | --- |
| `{"count":2}` | `{ ok: true, value: { count: 2 } }` |
| `{"count":` (malformed) | `{ ok: false, error: SyntaxError }` |
| a `Symbol`, or an object whose `toString()` throws | the original error is **re-thrown** (TypeError, RangeError, …) |

The `catch` block only handles `SyntaxError` and re-throws everything else — no catch-all.

## Invariant (tested over a sequence of calls)
For `createJsonReader()` after any sequence of `read()` calls:
1. `parsed + failed` equals the number of calls that returned normally.
2. A call that threw changed nothing.
3. `lastGood` is the most recent valid value (`null` if none); malformed input never overwrites it.

## Run
No install needed (only `node:test` and `node:assert/strict`):
```bash
node --test 14_Day_Error_handling/applied-labs/r54-t034/example.test.mjs
```
