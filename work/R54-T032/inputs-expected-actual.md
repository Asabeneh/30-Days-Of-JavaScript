# R54-T032 — inputs, expected vs actual
| Input / action | Expected | Actual |
| --- | --- | --- |
| a.increment() ×2, b untouched | a=2, b=0 | 2, 0 (tests 1, 3) |
| window globals after load | none added; `count`, `createCounter` undefined | none (test 4) |
| returned object keys | increment, read | increment, read (test 5) |
| empty step box / `increment()` | step 1 | +1, no error (test 6) |
| steps 0, -1, 1.5, abc, null (UI) | error shown, value unchanged | matches (test 7) |
| steps 0,-1,1.5,NaN,Infinity,'','2',null,true,{} (API) | Type/RangeError, count stays 5 | matches (test 8) |
| start -1,1.5,NaN,'3',null,MAX+1 | throws | matches (test 9) |
| MAX_SAFE_INTEGER-1 then +1, then +1 | reaches MAX; next throws RangeError; count stays MAX | matches (test 10) |
| Console / page errors | none | none (test 11) |
Full run log: actual-output.txt (exit code in exit-code.txt).
Negative control: with `count += step + 1` sabotage the check exited non-zero (see negative-control.txt).
