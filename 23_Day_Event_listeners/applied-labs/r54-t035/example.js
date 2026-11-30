// R54-T035 (added activity) — event lifecycle with injected fixtures.
// Contract:
//   * One click increments once.
//   * Re-mounting never duplicates the handler (mount cleans up the previous mount first).
//   * unmount() removes the handler, so later clicks cause no updates.
//   * Keyboard activation (Enter / Space) works because the control is a native <button>;
//     adding our own keydown handler would make it fire twice, so we deliberately do not.
// Determinism: time and storage are INJECTED (clock, storage), so two isolated runs give identical results.

export const KEYS = { count: 'r54-t035:count', last: 'r54-t035:last' };

export function createMemoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => { data.set(key, String(value)); },
    removeItem: (key) => { data.delete(key); },
  };
}

// Fake clock: first call = start, then +stepMs per call (2026-01-01T00:00:00.000Z, :01.000Z, ...).
export function createFakeClock(start = Date.UTC(2026, 0, 1), stepMs = 1000) {
  let calls = 0;
  return () => start + stepMs * calls++;
}

const mounted = new WeakMap(); // root element -> active mount

export function mountCounter(root, { clock = createFakeClock(), storage = createMemoryStorage() } = {}) {
  mounted.get(root)?.unmount(); // re-mount: remove the previous handler BEFORE adding a new one

  const button = root.querySelector('[data-role=inc]');
  const countEl = root.querySelector('[data-role=count]');
  const lastEl = root.querySelector('[data-role=last]');
  if (!button || !countEl || !lastEl) throw new Error('mountCounter: expected inc button, count and last elements');

  // Restore state from injected storage; a corrupt stored count falls back to 0.
  let count = Number.parseInt(storage.getItem(KEYS.count) ?? '0', 10);
  if (!Number.isSafeInteger(count) || count < 0) count = 0;
  let last = storage.getItem(KEYS.last) ?? 'never';

  const render = () => {
    countEl.textContent = String(count);
    lastEl.textContent = last;
  };

  function onClick() {
    count += 1;
    last = new Date(clock()).toISOString();
    storage.setItem(KEYS.count, count);
    storage.setItem(KEYS.last, last);
    render();
  }

  button.addEventListener('click', onClick);
  render();

  let active = true;
  const handle = {
    storage,
    clock,
    getCount: () => count,
    unmount() {
      if (!active) return; // safe to call twice
      active = false;
      button.removeEventListener('click', onClick);
      if (mounted.get(root) === handle) mounted.delete(root);
    },
  };
  mounted.set(root, handle);
  return handle;
}

// Auto-mount on the lab page with fresh deterministic fixtures.
const appRoot = typeof document !== 'undefined' ? document.getElementById('app') : null;
export const demo = appRoot ? mountCounter(appRoot) : null;
