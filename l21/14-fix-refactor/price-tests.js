const test = require("node:test");
const assert = require("node:assert");
const { parseQty, linePrice } = require("./price.js");

test("1 পরিমাণ চলে", () => {
  assert.strictEqual(parseQty("1"), 1);
});
test("0 চলে না", () => {
  assert.strictEqual(parseQty("0"), null);
});
test("দামের লেখা", () => {
  assert.strictEqual(linePrice(80, "2"), "2 × 80 = 160 টাকা");
});
