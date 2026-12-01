const test = require("node:test");
const assert = require("node:assert");
const { chunk } = require("./chunk.js");

test("সমান ভাগ", () => {
  assert.deepStrictEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
});
test("শেষ ভাগ ছোট", () => {
  assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});
test("খালি তালিকা", () => {
  assert.deepStrictEqual(chunk([], 3), []);
});
test("size 1-এর কম হলে RangeError", () => {
  assert.throws(() => chunk([1], 0), RangeError);
});
test("আসল তালিকা বদলায় না", () => {
  const list = [1, 2, 3];
  chunk(list, 2);
  assert.deepStrictEqual(list, [1, 2, 3]);
});
