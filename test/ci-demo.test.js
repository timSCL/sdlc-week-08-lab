import test from "node:test";
import assert from "node:assert/strict";
// Harmless CI demonstration only. Temporarily change expected 4 to 5
// on a separate branch, observe failure, then restore 4.
test("classroom arithmetic fixture", () => {
  assert.equal(2 + 2, 5);
});
