# R54-T031 — inputs, expected vs actual
| Input / action | Expected | Actual |
| --- | --- | --- |
| Load page | A: Asha 42, Ben 30, Chen 18 | matches (test 1) |
| Click Series B | B: Dara 55, Eli 25, Fay 10 | matches (test 2) |
| A → B → A | A values restored | matches (test 3) |
| 6 rapid switches | 3 `<li>`, first `<li>` is the same node, 3 buttons, 1 no-data node | matches (test 4) |
| Click Empty | `No data to display`, 0 rows | matches (test 6) |
| Empty → A | values restored, message hidden | matches (test 7) |
| Console / page errors | none | none (test 8) |
Full run log: actual-output.txt (exit code in exit-code.txt).
Negative control: with the message text sabotaged the check exited non-zero (see negative-control.txt).
