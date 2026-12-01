const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/15-fix-double] ফল: doubled([1, 2, 3])", () => {
  assert.strictEqual(evalIn(F("double.js"), "JSON.stringify(doubled([1, 2, 3]))").value, "[2,4,6]", "`JSON.stringify(doubled([1, 2, 3]))` → আশা ছিল \"[2,4,6]\"");
});
test("[l14/15-fix-double] ফল: doubled([])", () => {
  assert.strictEqual(evalIn(F("double.js"), "JSON.stringify(doubled([]))").value, "[]", "`JSON.stringify(doubled([]))` → আশা ছিল \"[]\"");
});
test("[l14/15-fix-double] ফল: (() => { const a = [5]; doubled(a); return a[0]; })()", () => {
  assert.strictEqual(evalIn(F("double.js"), "(() => { const a = [5]; doubled(a); return a[0]; })()").value, 5, "`(() => { const a = [5]; doubled(a); return a[0]; })()` → আশা ছিল 5");
});
