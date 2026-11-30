// R54-T035 check — run with: node 23_Day_Event_listeners/applied-labs/r54-t035/check.mjs
// Runs the same scenario in TWO isolated browser contexts and requires both transcripts to equal each other
// and a hand-written expected table. Exits non-zero on any failed assertion or console/page error.
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = dirname(fileURLToPath(import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
const server = http.createServer(async (req, res) => {
  const path = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  try {
    res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'text/plain' });
    res.end(await readFile(join(root, path)));
  } catch { res.writeHead(404).end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;

const results = [];
async function test(name, fn) {
  try { await fn(); results.push({ name, ok: true }); console.log(`  ok  ${name}`); }
  catch (error) { results.push({ name, ok: false }); console.log(`  FAIL ${name}\n       ${error.message}`); }
}

const T = (s) => `2026-01-01T00:00:0${s}.000Z`;
// Hand-written expected table: what a person would predict for this script of actions.
const EXPECTED = [
  { step: 'initial (auto-mounted)',         count: '0', last: 'never', stored: null, listeners: 1 },
  { step: 'after 1 mouse click',            count: '1', last: T(0),    stored: '1',  listeners: 1 },
  { step: 'after Enter key',                count: '2', last: T(1),    stored: '2',  listeners: 1 },
  { step: 'after Space key',                count: '3', last: T(2),    stored: '3',  listeners: 1 },
  { step: 'after 3 re-mounts',              count: '3', last: T(2),    stored: '3',  listeners: 1 },
  { step: 'one click after re-mounts',      count: '4', last: T(3),    stored: '4',  listeners: 1 },
  { step: 'after unmount (cleanup)',        count: '4', last: T(3),    stored: '4',  listeners: 0 },
  { step: 'click after cleanup',            count: '4', last: T(3),    stored: '4',  listeners: 0 },
  { step: 'mount again + one click',        count: '5', last: T(4),    stored: '5',  listeners: 1 },
];

async function runScenario(browser) {
  const context = await browser.newContext(); // fresh, isolated session
  const page = await context.newPage();
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));

  // Count active click listeners on the button (test-only instrumentation, installed before the page loads).
  await page.addInitScript(() => {
    const active = new Set();
    const add = EventTarget.prototype.addEventListener;
    const remove = EventTarget.prototype.removeEventListener;
    const isBtn = (t) => t instanceof Element && t.matches('[data-role=inc]');
    EventTarget.prototype.addEventListener = function (type, fn, opts) {
      if (type === 'click' && isBtn(this)) active.add(fn);
      return add.call(this, type, fn, opts);
    };
    EventTarget.prototype.removeEventListener = function (type, fn, opts) {
      if (type === 'click' && isBtn(this)) active.delete(fn);
      return remove.call(this, type, fn, opts);
    };
    Object.defineProperty(window, '__activeClickListeners', { get: () => active.size });
  });

  await page.goto(url);
  await page.evaluate(async () => { const m = await import('./example.js'); window.__m = m; window.__h = m.demo; });

  const transcript = [];
  const snap = async (step) => transcript.push({
    step,
    ...(await page.evaluate(() => ({
      count: document.querySelector('[data-role=count]').textContent,
      last: document.querySelector('[data-role=last]').textContent,
      stored: window.__h.storage.getItem(window.__m.KEYS.count),
      listeners: window.__activeClickListeners,
    }))),
  });
  const remount = () => page.evaluate(() => {
    window.__h = window.__m.mountCounter(document.getElementById('app'),
      { storage: window.__m.demo.storage, clock: window.__m.demo.clock });
  });

  await snap('initial (auto-mounted)');
  await page.click('[data-role=inc]');                       await snap('after 1 mouse click');
  await page.focus('[data-role=inc]'); await page.keyboard.press('Enter'); await snap('after Enter key');
  await page.keyboard.press('Space');                        await snap('after Space key');
  for (let i = 0; i < 3; i++) await remount();               await snap('after 3 re-mounts');
  await page.click('[data-role=inc]');                       await snap('one click after re-mounts');
  await page.evaluate(() => window.__h.unmount());           await snap('after unmount (cleanup)');
  await page.click('[data-role=inc]');                       await snap('click after cleanup');
  await remount(); await page.click('[data-role=inc]');      await snap('mount again + one click');

  await context.close();
  return { transcript, problems };
}

const browser = await chromium.launch();
try {
  const runA = await runScenario(browser);
  const runB = await runScenario(browser);

  await test('run 1 matches the hand-written expected table (click, keyboard, re-mount, cleanup)', () => {
    assert.deepEqual(runA.transcript, EXPECTED);
  });
  await test('run 2 (fresh isolated session) matches the same table', () => {
    assert.deepEqual(runB.transcript, EXPECTED);
  });
  await test('two isolated runs agree with each other exactly', () => {
    assert.deepEqual(runA.transcript, runB.transcript);
  });
  await test('one click increments exactly once (even after 3 re-mounts)', () => {
    const at = (s) => runA.transcript.find((r) => r.step === s);
    assert.equal(Number(at('one click after re-mounts').count) - Number(at('after 3 re-mounts').count), 1);
  });
  await test('keyboard activation works for both Enter and Space', () => {
    const counts = runA.transcript.map((r) => Number(r.count));
    assert.equal(counts[2] - counts[1], 1);
    assert.equal(counts[3] - counts[2], 1);
  });
  await test('cleanup leaves zero listeners and a later click changes nothing', () => {
    const after = runA.transcript.find((r) => r.step === 'after unmount (cleanup)');
    const clicked = runA.transcript.find((r) => r.step === 'click after cleanup');
    assert.equal(after.listeners, 0);
    assert.deepEqual({ ...clicked, step: '' }, { ...after, step: '' });
  });
  await test('no console errors or page errors in either run', () => {
    assert.deepEqual([...runA.problems, ...runB.problems], []);
  });
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
}
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} tests passed`);
if (results.length === 0) { console.error('no tests executed'); process.exit(1); }
process.exit(failed.length ? 1 : 0);
