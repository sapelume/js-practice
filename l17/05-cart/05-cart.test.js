const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/05-cart] ফল: new Cart().add(\"ডিম\", 12, 6).add(\"চাল\", 80).total()", () => {
  assert.strictEqual(evalIn(F("cart.js"), "new Cart().add(\"ডিম\", 12, 6).add(\"চাল\", 80).total()").value, 152, "`new Cart().add(\"ডিম\", 12, 6).add(\"চাল\", 80).total()` → আশা ছিল 152");
});
test("[l17/05-cart] ফল: new Cart().add(\"ডিম\", 12, 6).add(\"চাল\", 80).count()", () => {
  assert.strictEqual(evalIn(F("cart.js"), "new Cart().add(\"ডিম\", 12, 6).add(\"চাল\", 80).count()").value, 7, "`new Cart().add(\"ডিম\", 12, 6).add(\"চাল\", 80).count()` → আশা ছিল 7");
});
test("[l17/05-cart] ফল: new Cart().total()", () => {
  assert.strictEqual(evalIn(F("cart.js"), "new Cart().total()").value, 0, "`new Cart().total()` → আশা ছিল 0");
});
test("[l17/05-cart] ফল: Object.keys(new Cart().add(\"দুধ\", 90)).length (private ঘর বাইরে দেখা য", () => {
  assert.strictEqual(evalIn(F("cart.js"), "Object.keys(new Cart().add(\"দুধ\", 90)).length").value, 0, "`Object.keys(new Cart().add(\"দুধ\", 90)).length` → আশা ছিল 0");
});
test("[l17/05-cart] code-এর নিয়ম: জিনিসগুলো private #items-এ রাখো।", () => {
  assert.match(source(F("cart.js")), /#items/, "জিনিসগুলো private #items-এ রাখো।");
});
