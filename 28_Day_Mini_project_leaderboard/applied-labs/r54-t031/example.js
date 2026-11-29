// R54-T031 (added activity) — local chart dashboard.
// Contract:
//   * Switch between two supplied data series (A and B) without duplicating DOM nodes.
//   * A -> B -> A restores the original values.
//   * Empty data shows an explicit "No data to display" message instead of a blank chart.
// All data is local; there are no network calls.

export const SERIES = {
  A: [
    { label: 'Asha', value: 42 },
    { label: 'Ben', value: 30 },
    { label: 'Chen', value: 18 },
  ],
  B: [
    { label: 'Dara', value: 55 },
    { label: 'Eli', value: 25 },
    { label: 'Fay', value: 10 },
  ],
  EMPTY: [],
};

export const NO_DATA_MESSAGE = 'No data to display';

export function createDashboard(root, series = SERIES) {
  // Build the static skeleton ONCE. Everything after this only updates it.
  root.innerHTML = `
    <h1>Leaderboard dashboard</h1>
    <div class="controls" role="group" aria-label="Choose data series"></div>
    <ul class="chart" data-testid="chart"></ul>
    <p class="no-data" data-testid="no-data" role="status" hidden>${NO_DATA_MESSAGE}</p>`;

  const controls = root.querySelector('.controls');
  const chart = root.querySelector('.chart');
  const noData = root.querySelector('.no-data');
  const buttons = {};

  function makeRow() {
    const li = document.createElement('li');
    li.innerHTML = '<span class="label"></span><span class="bar"></span><span class="value"></span>';
    return li;
  }

  function render(data) {
    const rows = Array.isArray(data) ? data : [];
    const isEmpty = rows.length === 0;

    // Reuse existing <li> nodes; only add/remove the difference in length.
    while (chart.children.length < rows.length) chart.appendChild(makeRow());
    while (chart.children.length > rows.length) chart.lastElementChild.remove();

    const max = Math.max(...rows.map((r) => r.value), 1);
    rows.forEach((row, i) => {
      const li = chart.children[i];
      li.querySelector('.label').textContent = row.label;
      li.querySelector('.value').textContent = String(row.value);
      li.querySelector('.bar').style.width = `${(row.value / max) * 100}%`;
    });

    chart.hidden = isEmpty;
    noData.hidden = !isEmpty;
  }

  function select(name) {
    if (!(name in series)) throw new RangeError(`Unknown series: ${name}`);
    Object.entries(buttons).forEach(([key, btn]) => btn.setAttribute('aria-pressed', String(key === name)));
    render(series[name]);
  }

  Object.keys(series).forEach((name) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = name === 'EMPTY' ? 'Empty' : `Series ${name}`;
    btn.dataset.series = name;
    btn.addEventListener('click', () => select(name));
    buttons[name] = btn;
    controls.appendChild(btn);
  });

  select(Object.keys(series)[0]);
  return { select, render };
}

// Auto-mount when loaded in the lab page.
if (typeof document !== 'undefined') {
  const root = document.getElementById('app');
  if (root) createDashboard(root);
}
