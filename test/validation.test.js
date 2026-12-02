import test from "node:test";
import assert from "node:assert/strict";
import { isValidSearch } from "../src/validation.js";

test("normal search is valid", () => {
  assert.equal(isValidSearch("Security"), true);
});
test("search boundaries and type", () => {
  assert.equal(isValidSearch("11111111112222222222333333333344444444445555555555666666666688888888887777777777"), true);
  assert.equal(isValidSearch("111111111122222222223333333333444444444455555555556666666666888888888877777777779"), false);
  assert.equal(isValidSearch(null), false);
  assert.equal(isValidSearch(""), false);
});
test("legitimate punctuation and Unicode", () => {
  assert.equal(isValidSearch("O'Reilly"), true);
  assert.equal(isValidSearch("蒸ぐト"), true);
});
