// R54-T033 check — run with: node 29_Day_Mini_project_animating_characters/applied-labs/r54-t033/check.mjs
// Compares the lab against (1) a hard-coded expected-result table and (2) an independent reference
// implementation (reference.js). Exits non-zero on any failed assertion or console/page error.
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

// Independent expected-result table (written by hand from the dataset, not computed by any code).
const AN_ASC = ['Andy:2', 'Anna:10', 'Dan:25', 'Hannah:100'];
const TABLE = [
  { query: '',       direction: 'asc',  expected: ['Andy:2', 'Cara:3', 'Bob:7', 'Anna:10', 'Dan:25', 'Hannah:100'] },
  { query: 'an',     direction: 'asc',  expected: AN_ASC },
  { query: 'AN',     direction: 'asc',  expected: AN_ASC },
  { query: '  An ',  direction: 'asc',  expected: AN_ASC },
  { query: 'an',     direction: 'desc', expected: ['Hannah:100', 'Dan:25', 'Anna:10', 'Andy:2'] },
  { query: 'b',      direction: 'asc',  expected: ['Bob:7'] },
  { query: 'h',      direction: 'desc', expected: ['Hannah:100'] },
  { query: 'zzz',    direction: 'asc',  expected: [] },
];

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  await page.goto(url);

  const rows = () => page.$$eval('[data-testid=results] li', (lis) =>
    lis.map((li) => `${li.querySelector('.name').textContent}:${li.querySelector('.score').textContent}`));
  const run = async (query, direction) => {
    await page.fill('#query', query);
    await page.selectOption('#direction', direction);
  };

  await test('UI matches the expected-result table for every row', async () => {
    for (const { query, direction, expected } of TABLE) {
      await run(query, direction);
      assert.deepEqual(await rows(), expected, `query=${JSON.stringify(query)} direction=${direction}`);
    }
  });

  await test('numeric order: 2 comes before 10 (not string order)', async () => {
    await run('an', 'asc');
    const scores = (await rows()).map((r) => Number(r.split(':')[1]));
    assert.deepEqual(scores, [2, 10, 25, 100]);
    assert.notDeepEqual(scores.map(String), ['10', '100', '2', '25']);
    assert.ok(scores.indexOf(2) < scores.indexOf(10));
  });

  await test('query is case-insensitive: an / AN / aN select the same records', async () => {
    const seen = [];
    for (const q of ['an', 'AN', 'aN']) { await run(q, 'asc'); seen.push(await rows()); }
    assert.deepEqual(seen[0], seen[1]);
    assert.deepEqual(seen[0], seen[2]);
  });

  await test('no match shows an explicit message; clearing the query restores everything', async () => {
    await run('zzz', 'asc');
    assert.equal(await page.locator('[data-testid=no-match]').isVisible(), true);
    assert.deepEqual(await rows(), []);
    await run('', 'asc');
    assert.equal(await page.locator('[data-testid=no-match]').isVisible(), false);
    assert.equal((await rows()).length, 6);
  });

  await test('implementation agrees with the independent reference on every query/direction pair', async () => {
    const out = await page.evaluate(async () => {
      const { searchAndSort, CHARACTERS } = await import('./example.js');
      const { referenceSearchAndSort } = await import('./reference.js');
      const queries = ['', ' ', 'a', 'A', 'an', 'AN', ' an ', 'n', 'h', 'b', 'o', 'zzz', 'Hannah', 'hannahh'];
      const mismatches = [];
      for (const q of queries) for (const d of ['asc', 'desc']) {
        const a = JSON.stringify(searchAndSort(CHARACTERS, q, d));
        const b = JSON.stringify(referenceSearchAndSort(CHARACTERS, q, d));
        if (a !== b) mismatches.push({ q, d, a, b });
      }
      return { checked: queries.length * 2, mismatches };
    });
    assert.equal(out.checked, 28);
    assert.deepEqual(out.mismatches, []);
  });

  await test('filter-then-sort selects exactly the filter-only records and never mutates the input', async () => {
    const out = await page.evaluate(async () => {
      const { searchAndSort, CHARACTERS } = await import('./example.js');
      const before = JSON.stringify(CHARACTERS);
      const filterOnly = CHARACTERS.filter((c) => c.name.toLowerCase().includes('an')).map((c) => c.id).sort();
      const selected = searchAndSort(CHARACTERS, 'AN', 'desc').map((c) => c.id).sort();
      let threw = '';
      try { searchAndSort(CHARACTERS, 'an', 'sideways'); } catch (e) { threw = e.name; }
      return { filterOnly, selected, unchanged: before === JSON.stringify(CHARACTERS), threw };
    });
    assert.deepEqual(out.selected, out.filterOnly);
    assert.equal(out.unchanged, true);
    assert.equal(out.threw, 'RangeError');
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
