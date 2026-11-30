# R54-T033 — inputs, expected vs actual
Dataset: Anna 10, Andy 2, Bob 7, Hannah 100, Dan 25, Cara 3. Expected values were written by hand in check.mjs (not computed by code).
| Query | Sort | Expected | Actual |
| --- | --- | --- | --- |
| (empty) | asc | Andy:2, Cara:3, Bob:7, Anna:10, Dan:25, Hannah:100 | match |
| an / AN / "  An " | asc | Andy:2, Anna:10, Dan:25, Hannah:100 | match (all three) |
| an | desc | Hannah:100, Dan:25, Anna:10, Andy:2 | match |
| b / h | asc / desc | Bob:7 / Hannah:100 | match |
| zzz | asc | no rows + "No matching characters" | match |
Also compared: example.js vs reference.js over 28 query/direction pairs -> 0 mismatches; input array unchanged; invalid direction -> RangeError.
Negative control: with the numeric comparator replaced by default `.sort()` the check exited 1 (negative-control.txt).
Run log: actual-output.txt, exit-code.txt.
