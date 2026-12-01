const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/debug-2] ফল: shop.greet()", () => {
  assert.strictEqual(evalIn(F("shop.js"), "shop.greet()").value, "স্বাগতম, রিনার টিফিনে", "`shop.greet()` → আশা ছিল \"স্বাগতম, রিনার টিফিনে\"");
});
test("[l15/debug-2] ফল: shop.openFor(8)", () => {
  assert.strictEqual(evalIn(F("shop.js"), "shop.openFor(8)").value, "রিনার টিফিন আজ 8 ঘণ্টা খোলা", "`shop.openFor(8)` → আশা ছিল \"রিনার টিফিন আজ 8 ঘণ্টা খোলা\"");
});
