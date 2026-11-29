// R54-T031 check — run with: node 28_Day_Mini_project_leaderboard/applied-labs/r54-t031/check.mjs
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
  await page.goto(url);

  const readRows = () => page.$$eval('[data-testid=chart] li', (lis) =>
    lis.map((li) => [li.querySelector('.label').textContent, li.querySelector('.value').textContent]));
  const rowCount = () => page.locator('[data-testid=chart] li').count();
  const pick = (name) => page.click(`button[data-series="${name}"]`);

  const A = [['Asha', '42'], ['Ben', '30'], ['Chen', '18']];
  const B = [['Dara', '55'], ['Eli', '25'], ['Fay', '10']];

  await test('initial render shows series A and no no-data message', async () => {
    assert.deepEqual(await readRows(), A);
    assert.equal(await page.locator('[data-testid=no-data]').isVisible(), false);
  });

  await test('switching to B shows B values', async () => {
    await pick('B');
    assert.deepEqual(await readRows(), B);
  });

  await test('A -> B -> A restores the original values', async () => {
    await pick('A');
    assert.deepEqual(await readRows(), A);
  });

  await test('switching never duplicates DOM nodes (count stays 3, same <li> elements reused)', async () => {
    await page.evaluate(() => {
      window.__first = document.querySelector('[data-testid=chart] li');
    });
    for (const name of ['B', 'A', 'B', 'A', 'B', 'A']) {
      await pick(name);
      assert.equal(await rowCount(), 3);
    }
    const sameNode = await page.evaluate(() => window.__first === document.querySelector('[data-testid=chart] li'));
    assert.equal(sameNode, true, 'first <li> should be the same node after many switches');
    assert.equal(await page.locator('.controls button').count(), 3);
    assert.equal(await page.locator('[data-testid=no-data]').count(), 1);
  });

  await test('bar widths scale to the max value of the active series', async () => {
    await pick('A');
    const widths = await page.$$eval('.bar', (bars) => bars.map((b) => b.style.width));
    assert.equal(widths[0], '100%');
    assert.ok(parseFloat(widths[2]) < parseFloat(widths[1]));
  });

  await test('empty data shows an explicit no-data message and no rows', async () => {
    await pick('EMPTY');
    const msg = page.locator('[data-testid=no-data]');
    assert.equal(await msg.isVisible(), true);
    assert.equal((await msg.textContent()).trim(), 'No data to display');
    assert.equal(await rowCount(), 0);
  });

  await test('recovering from empty back to A restores values and hides the message', async () => {
    await pick('A');
    assert.deepEqual(await readRows(), A);
    assert.equal(await page.locator('[data-testid=no-data]').isVisible(), false);
    assert.equal(await rowCount(), 3);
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
