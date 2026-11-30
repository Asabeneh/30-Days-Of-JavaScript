// R54-T033 (added activity) — search and sort composition.
// Contract: combine a case-insensitive query with a numeric sort on a local dataset.
//   * Filtering then sorting gives the same selected records, in numeric order.
//   * Numeric order: 2 comes before 10 (a default .sort() would put "10" before "2").
//   * The input array is never mutated.
// A separate, deliberately simple reference implementation lives in reference.js; check.mjs compares both.

export const CHARACTERS = [
  { id: 1, name: 'Anna', score: 10 },
  { id: 2, name: 'Andy', score: 2 },
  { id: 3, name: 'Bob', score: 7 },
  { id: 4, name: 'Hannah', score: 100 },
  { id: 5, name: 'Dan', score: 25 },
  { id: 6, name: 'Cara', score: 3 },
];

export function searchAndSort(items, query = '', direction = 'asc') {
  if (direction !== 'asc' && direction !== 'desc') {
    throw new RangeError(`direction must be 'asc' or 'desc', received ${String(direction)}`);
  }
  const needle = String(query).trim().toLowerCase(); // case-insensitive; empty query keeps everything
  const sign = direction === 'asc' ? 1 : -1;
  return items
    .filter((item) => item.name.toLowerCase().includes(needle)) // filter() returns a new array,
    .sort((a, b) => sign * (a.score - b.score));                // so sort() never touches `items`
}

// ---- Browser demo (runs only on the lab page) ----
if (typeof document !== 'undefined') {
  const queryInput = document.getElementById('query');
  if (queryInput) {
    const direction = document.getElementById('direction');
    const list = document.getElementById('results');
    const empty = document.getElementById('no-match');
    const render = () => {
      const rows = searchAndSort(CHARACTERS, queryInput.value, direction.value);
      list.replaceChildren(
        ...rows.map((row) => {
          const li = document.createElement('li');
          li.innerHTML = '<span class="name"></span> <span class="score"></span>';
          li.querySelector('.name').textContent = row.name;
          li.querySelector('.score').textContent = String(row.score);
          return li;
        }),
      );
      empty.hidden = rows.length > 0;
    };
    queryInput.addEventListener('input', render);
    direction.addEventListener('change', render);
    render();
  }
}
