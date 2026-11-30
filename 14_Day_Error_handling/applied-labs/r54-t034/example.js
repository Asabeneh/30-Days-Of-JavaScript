// R54-T034 (added activity) — exception boundary: catch ONLY the error you expect.
//
// Contract
//   * parseJson('{"count":2}')  -> { ok: true, value: { count: 2 } }
//   * parseJson('{"count":')    -> { ok: false, error: <SyntaxError> }   (malformed JSON is a normal, handled result)
//   * Any OTHER error type (TypeError, RangeError, ...) is a programmer error and must SURFACE, so the
//     catch block re-throws everything that is not a SyntaxError. No blanket catch.
//
// Invariant for createJsonReader() across ANY sequence of read() calls:
//   (I1) parsed + failed === number of read() calls that returned normally
//   (I2) a read() call that threw changed nothing (state is exactly as before it)
//   (I3) lastGood is the value of the most recent VALID input (null if none yet);
//        malformed input never overwrites it.

export function parseJson(text) {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (error) {
    if (error instanceof SyntaxError) return { ok: false, error };
    throw error; // programmer errors must not be hidden
  }
}

export function createJsonReader() {
  let lastGood = null;
  let parsed = 0;
  let failed = 0;

  return {
    read(text) {
      const result = parseJson(text); // may throw: then none of the lines below run (I2)
      if (result.ok) {
        lastGood = result.value;
        parsed += 1;
      } else {
        failed += 1;
      }
      return result;
    },
    state() {
      return { lastGood: structuredClone(lastGood), parsed, failed };
    },
  };
}
