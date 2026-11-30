# R54-T035 — inputs, expected vs actual
Injected fixtures: fake clock (2026-01-01T00:00:00.000Z, +1 s per click) and in-memory storage; no real time/storage/network.
| Step | count | last click | stored | active listeners |
| --- | --- | --- | --- | --- |
| initial | 0 | never | null | 1 |
| 1 mouse click | 1 | 00:00:00 | 1 | 1 |
| Enter | 2 | 00:00:01 | 2 | 1 |
| Space | 3 | 00:00:02 | 3 | 1 |
| after 3 re-mounts | 3 | 00:00:02 | 3 | 1 |
| 1 click after re-mounts | 4 | 00:00:03 | 4 | 1 |
| after unmount | 4 | 00:00:03 | 4 | 0 |
| click after cleanup | 4 | 00:00:03 | 4 | 0 |
| mount again + click | 5 | 00:00:04 | 5 | 1 |
Actual: both isolated browser runs equal this table and equal each other.
Negative control: with the "clean up previous mount" line removed the check exited 1 (negative-control.txt).
