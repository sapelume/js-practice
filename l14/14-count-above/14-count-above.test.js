const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/14-count-above] ফল: countAtLeast([12, 15, 10, 18, 20, 0, 22], 15)", () => {
  assert.strictEqual(evalIn(F("above.js"), "JSON.stringify(countAtLeast([12, 15, 10, 18, 20, 0, 22], 15))").value, "4", "`JSON.stringify(countAtLeast([12, 15, 10, 18, 20, 0, 22], 15))` → আশা ছিল \"4\"");
});
test("[l14/14-count-above] ফল: countAtLeast([], 5)", () => {
  assert.strictEqual(evalIn(F("above.js"), "JSON.stringify(countAtLeast([], 5))").value, "0", "`JSON.stringify(countAtLeast([], 5))` → আশা ছিল \"0\"");
});
test("[l14/14-count-above] ফল: countAtLeast([1, 2], 3)", () => {
  assert.strictEqual(evalIn(F("above.js"), "JSON.stringify(countAtLeast([1, 2], 3))").value, "0", "`JSON.stringify(countAtLeast([1, 2], 3))` → আশা ছিল \"0\"");
});
