// Simple, independent reference for R54-T033. Uses plain loops and an insertion sort only:
// no Array.filter, no Array.sort, no comparator tricks, so it shares no logic with example.js.
export function referenceSearchAndSort(items, query, direction) {
  const needle = String(query).trim().toLowerCase();
  const picked = [];
  for (let i = 0; i < items.length; i++) {
    if (items[i].name.toLowerCase().indexOf(needle) !== -1) picked.push(items[i]);
  }
  for (let i = 1; i < picked.length; i++) {          // insertion sort, stable
    const current = picked[i];
    let j = i - 1;
    while (j >= 0 && (direction === 'desc' ? picked[j].score < current.score : picked[j].score > current.score)) {
      picked[j + 1] = picked[j];
      j--;
    }
    picked[j + 1] = current;
  }
  return picked;
}
