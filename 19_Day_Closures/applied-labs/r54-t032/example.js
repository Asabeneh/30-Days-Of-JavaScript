// R54-T032 (added activity) — closure isolation with boundary / invalid-input handling.
//
// Contract:
//   createCounter(start = 0) -> { increment(step = 1), read() }
//   * Each call creates its own private `count`; two counters never share state.
//   * Incrementing one counter twice gives 2 on that counter and 0 on the other.
//   * `count` is NOT a global (it lives only in the closure).
//
// Boundary / invalid-input rules (the focus of this lab):
//   * `start` and `step` must be whole numbers within the safe-integer range.
//   * `step` omitted (undefined)  -> default 1 (this is the only "empty" input that is allowed).
//   * `step` of '', null, NaN, 0, negative, 1.5, '2' (string) -> rejected with TypeError/RangeError,
//     and the stored count is left unchanged.
//   * Exact upper boundary: count may equal Number.MAX_SAFE_INTEGER (9007199254740991), but
//     increment(step) throws a RangeError if count + step would be greater than that.

const MAX = Number.MAX_SAFE_INTEGER;

function assertSafeWhole(name, value) {
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    throw new TypeError(`${name} must be a whole number, received ${describe(value)}`);
  }
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(`${name} must be a safe integer`);
  }
}

function describe(value) {
  return typeof value === 'string' ? JSON.stringify(value) : String(value);
}

export function createCounter(start = 0) {
  assertSafeWhole('start', start);
  if (start < 0) throw new RangeError('start must be 0 or greater');

  let count = start; // private state: only reachable through the two methods below

  return {
    increment(step = 1) {
      assertSafeWhole('step', step);
      if (step < 1) throw new RangeError('step must be at least 1');
      if (count + step > MAX) {
        throw new RangeError(`count would pass Number.MAX_SAFE_INTEGER (${MAX})`);
      }
      count += step;
      return count;
    },
    read() {
      return count;
    },
  };
}

// ---- Browser demo (runs only on the lab page) -------------------------------------------------
function mountCounter(root, title) {
  const counter = createCounter();
  const box = document.createElement('section');
  box.className = 'counter';
  box.dataset.counter = title;
  box.innerHTML = `
    <h2>Counter ${title}</h2>
    <div class="value" data-role="value">0</div>
    <label>Step <input data-role="step" placeholder="1" aria-label="Step for counter ${title}"></label>
    <button type="button" data-role="inc">Increment</button>
    <div class="error" data-role="error" role="alert"></div>`;
  root.appendChild(box);

  const value = box.querySelector('[data-role=value]');
  const stepInput = box.querySelector('[data-role=step]');
  const error = box.querySelector('[data-role=error]');

  box.querySelector('[data-role=inc]').addEventListener('click', () => {
    error.textContent = '';
    try {
      // Empty box -> undefined -> default step. Anything else is passed through as typed text/number
      // so the invalid-input rules are really exercised.
      const raw = stepInput.value.trim();
      counter.increment(raw === '' ? undefined : raw === 'null' ? null : Number(raw));
    } catch (e) {
      error.textContent = `${e.name}: ${e.message}`;
    }
    value.textContent = String(counter.read());
  });
}

if (typeof document !== 'undefined') {
  const root = document.getElementById('app');
  if (root) {
    root.innerHTML = '<h1>Closure isolation</h1>';
    mountCounter(root, 'A');
    mountCounter(root, 'B');
  }
}
