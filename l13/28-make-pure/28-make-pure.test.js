const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/28-make-pure] ফল: applyDiscount(1000, 10)", () => {
  expectCall(F("pure.js"), "applyDiscount", [1000, 10], 900, { mustNotLog: true });
});
test("[l13/28-make-pure] ফল: applyDiscount(999, 5)", () => {
  expectCall(F("pure.js"), "applyDiscount", [999, 5], 949, { mustNotLog: true });
});
test("[l13/28-make-pure] ফল: applyDiscount(500, 0)", () => {
  expectCall(F("pure.js"), "applyDiscount", [500, 0], 500, { mustNotLog: true });
});
test("[l13/28-make-pure] ফল: ডাকলে বাইরের total বদলায় না", () => {
  assert.strictEqual(evalIn(F("pure.js"), "(() => { const t = total; applyDiscount(200, 50); return total === t; })()").value, true, "`(() => { const t = total; applyDiscount(200, 50); return total === t; })()` → আশা ছিল true");
});
test("[l13/28-make-pure] ঠিক উত্তর: ", () => {
  expectLines(F("pure.js"), ["900"], {});
});
