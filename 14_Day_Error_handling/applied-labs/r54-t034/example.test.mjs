// R54-T034 check — run with: node --test 14_Day_Error_handling/applied-labs/r54-t034/example.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseJson, createJsonReader } from './example.js';

test('valid {"count":2} succeeds', () => {
  const result = parseJson('{"count":2}');
  assert.equal(result.ok, true);
  assert.equal(result.value.count, 2);
  assert.deepEqual(result.value, { count: 2 });
});

test('malformed JSON returns a SyntaxError result instead of throwing', () => {
  for (const bad of ['{"count":', '{count:2}', "{'count':2}", '', '{"count":2,}', 'undefined']) {
    const result = parseJson(bad);
    assert.equal(result.ok, false, `input ${JSON.stringify(bad)}`);
    assert.ok(result.error instanceof SyntaxError, `input ${JSON.stringify(bad)}`);
  }
});

test('unrelated programmer errors surface (the catch is not a blanket catch)', () => {
  const boom = new RangeError('boom');
  const throwers = [
    { input: Symbol('not text'), check: (e) => e instanceof TypeError },
    { input: { toString() { throw boom; } }, check: (e) => e === boom },
    { input: { toString() { throw new EvalError('custom'); } }, check: (e) => e instanceof EvalError },
  ];
  for (const { input, check } of throwers) {
    assert.throws(() => parseJson(input), check);
  }
});

test('sequence invariant: valid, malformed, programmer error, valid, malformed', () => {
  const reader = createJsonReader();
  assert.deepEqual(reader.state(), { lastGood: null, parsed: 0, failed: 0 });

  assert.equal(reader.read('{"count":2}').ok, true);
  assert.deepEqual(reader.state(), { lastGood: { count: 2 }, parsed: 1, failed: 0 });

  assert.equal(reader.read('{"count":').ok, false); // malformed: counted, lastGood kept (I3)
  assert.deepEqual(reader.state(), { lastGood: { count: 2 }, parsed: 1, failed: 1 });

  const before = reader.state();
  assert.throws(() => reader.read(Symbol('bug')), TypeError); // programmer error surfaces...
  assert.deepEqual(reader.state(), before);                    // ...and changes nothing (I2)

  assert.equal(reader.read('{"count":5}').ok, true);
  assert.deepEqual(reader.state(), { lastGood: { count: 5 }, parsed: 2, failed: 1 });

  assert.equal(reader.read('nope').ok, false);
  assert.deepEqual(reader.state(), { lastGood: { count: 5 }, parsed: 2, failed: 2 });
});

test('invariant I1 holds over a longer mixed sequence', () => {
  const reader = createJsonReader();
  const inputs = ['{"count":1}', '[', '{"count":3}', '', '{"count":4}', 'x', '{"count":9}'];
  let returned = 0;
  for (const text of inputs) {
    reader.read(text);
    returned += 1;
    const { parsed, failed } = reader.state();
    assert.equal(parsed + failed, returned);
  }
  assert.deepEqual(reader.state(), { lastGood: { count: 9 }, parsed: 4, failed: 3 });
});

test('state() returns a copy, so callers cannot corrupt lastGood', () => {
  const reader = createJsonReader();
  reader.read('{"count":2}');
  reader.state().lastGood.count = 999;
  assert.equal(reader.state().lastGood.count, 2);
});
