// R54-T032 check — run with: node 19_Day_Closures/applied-labs/r54-t032/check.mjs
// Serves this folder on localhost, drives it with Playwright, fails (exit 1) on any assertion
// failure or any console/page error. Does NOT use console.assert.
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = dirname(fileURLToPath(import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

const server = http.createServer(async (req, res) => {
  if (req.url === '/__baseline__') { // empty same-origin page used to snapshot window globals
    res.writeHead(200, { 'content-type': 'text/html' });
    return res.end('<!doctype html><title>baseline</title>');
  }
  const path = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'text/plain' });
    res.end(body);
  } catch {
    res.writeHead(404).end('not found');
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;

const results = [];
async function test(name, fn) {
  try { await fn(); results.push({ name, ok: true }); console.log(`  ok  ${name}`); }
  catch (error) { results.push({ name, ok: false, error }); console.log(`  FAIL ${name}\n       ${error.message}`); }
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));

  // Baseline of window globals from a same-origin page that does NOT load example.js
  // (an empty page), so secure-context browser APIs are included in the baseline.
  await page.goto(`${url}__baseline__`);
  const globalsBefore = await page.evaluate(() => Object.getOwnPropertyNames(window));
  await page.goto(url);

  const value = (id) => page.locator(`[data-counter=${id}] [data-role=value]`).textContent();
  const err = (id) => page.locator(`[data-counter=${id}] [data-role=error]`).textContent();
  const click = (id) => page.click(`[data-counter=${id}] [data-role=inc]`);
  const setStep = (id, text) => page.fill(`[data-counter=${id}] [data-role=step]`, text);

  // Load the same module inside the page to test the API directly (module scope, not global).
  const api = (fnBody) => page.evaluate(async (body) => {
    const { createCounter } = await import('./example.js');
    return new Function('createCounter', `return (${body})(createCounter)`)(createCounter);
  }, fnBody.toString());

  await test('UI: incrementing A twice gives A=2 and B=0', async () => {
    await click('A'); await click('A');
    assert.equal(await value('A'), '2');
    assert.equal(await value('B'), '0');
  });

  await test('UI: incrementing B afterwards does not change A', async () => {
    await click('B');
    assert.equal(await value('B'), '1');
    assert.equal(await value('A'), '2');
  });

  await test('API: two instances are independent (2 vs 0)', async () => {
    const out = await api((createCounter) => {
      const a = createCounter(); const b = createCounter();
      a.increment(); a.increment();
      return [a.read(), b.read()];
    });
    assert.deepEqual(out, [2, 0]);
  });

  await test('internal state is not a global variable', async () => {
    const leaked = await page.evaluate((before) =>
      Object.getOwnPropertyNames(window).filter((n) => !before.includes(n)), globalsBefore);
    assert.deepEqual(leaked, []);
    assert.equal(await page.evaluate(() => typeof window.count), 'undefined');
    assert.equal(await page.evaluate(() => typeof window.createCounter), 'undefined');
  });

  await test('API: state is private (no count property on the returned object)', async () => {
    const keys = await api((createCounter) => Object.keys(createCounter()).sort());
    assert.deepEqual(keys, ['increment', 'read']);
  });

  await test('boundary: empty step input uses the default step of 1', async () => {
    await setStep('A', '');
    await click('A');
    assert.equal(await value('A'), '3');
    assert.equal(await err('A'), '');
  });

  await test('boundary: invalid steps in the UI show an error and leave the value unchanged', async () => {
    for (const bad of ['0', '-1', '1.5', 'abc', 'null']) {
      await setStep('B', bad);
      const before = await value('B');
      await click('B');
      assert.equal(await value('B'), before, `value changed for step "${bad}"`);
      assert.match(await err('B'), /(TypeError|RangeError)/, `no error shown for step "${bad}"`);
    }
  });

  await test('API: every invalid step throws and never changes the count', async () => {
    const out = await api((createCounter) => {
      const c = createCounter(5);
      const bad = [0, -1, 1.5, NaN, Infinity, '', '2', null, true, {}];
      const seen = bad.map((v) => {
        try { c.increment(v); return 'no-throw'; } catch (e) { return e.name; }
      });
      return { seen, count: c.read() };
    });
    assert.ok(out.seen.every((n) => n === 'TypeError' || n === 'RangeError'), JSON.stringify(out.seen));
    assert.equal(out.count, 5);
  });

  await test('API: invalid start values throw', async () => {
    const out = await api((createCounter) =>
      [-1, 1.5, NaN, '3', null, Number.MAX_SAFE_INTEGER + 1].map((v) => {
        try { createCounter(v); return 'no-throw'; } catch (e) { return e.name; }
      }));
    assert.ok(out.every((n) => n === 'TypeError' || n === 'RangeError'), JSON.stringify(out));
  });

  await test('API: exact upper boundary — MAX_SAFE_INTEGER is reachable, one more is rejected', async () => {
    const out = await api((createCounter) => {
      const max = Number.MAX_SAFE_INTEGER;
      const c = createCounter(max - 1);
      const reached = c.increment(); // exactly MAX: allowed
      let name = 'no-throw';
      try { c.increment(); } catch (e) { name = e.name; } // MAX + 1: rejected
      return { reached, max, name, after: c.read() };
    });
    assert.equal(out.reached, out.max);
    assert.equal(out.name, 'RangeError');
    assert.equal(out.after, out.max);
  });

  await test('no console errors or page errors occurred', async () => {
    assert.deepEqual(problems, []);
  });
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
}

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} tests passed`);
if (results.length === 0) { console.error('no tests executed'); process.exit(1); }
process.exit(failed.length ? 1 : 0);
