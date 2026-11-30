# R54-T034 — inputs, expected vs actual
| Input | Expected | Actual |
| --- | --- | --- |
| `{"count":2}` | ok:true, value {count:2} | match |
| `{"count":`, `{count:2}`, `{'count':2}`, ``, `{"count":2,}`, `undefined` | ok:false, SyntaxError | match |
| Symbol, object whose toString throws RangeError / EvalError | error re-thrown (TypeError / same RangeError / EvalError) | match |
| Sequence valid, malformed, programmer error, valid, malformed | state {lastGood,parsed,failed}: {2,1,0} -> {2,1,1} -> unchanged by thrown call -> {5,2,1} -> {5,2,2} | match |
| 7 mixed inputs | parsed+failed equals calls after every call; final {lastGood:{count:9},parsed:4,failed:3} | match |
Command: node --test .../example.test.mjs -> 6 tests, 6 pass, 0 fail.
Negative control: with the catch changed to swallow every error type, 2 tests failed and the command exited 1 (negative-control.txt).
