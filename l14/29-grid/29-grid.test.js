const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/29-grid] ফল: dayTotals([[5, 4, 3], [6, 4, 5], [4, 5, 6]])", () => {
  assert.strictEqual(evalIn(F("grid.js"), "JSON.stringify(dayTotals([[5, 4, 3], [6, 4, 5], [4, 5, 6]]))").value, "[12,15,15]", "`JSON.stringify(dayTotals([[5, 4, 3], [6, 4, 5], [4, 5, 6]]))` → আশা ছিল \"[12,15,15]\"");
});
test("[l14/29-grid] ফল: weekTotal([[5, 4, 3], [6, 4, 5], [4, 5, 6]])", () => {
  assert.strictEqual(evalIn(F("grid.js"), "JSON.stringify(weekTotal([[5, 4, 3], [6, 4, 5], [4, 5, 6]]))").value, "42", "`JSON.stringify(weekTotal([[5, 4, 3], [6, 4, 5], [4, 5, 6]]))` → আশা ছিল \"42\"");
});
test("[l14/29-grid] ফল: dayTotals([])", () => {
  assert.strictEqual(evalIn(F("grid.js"), "JSON.stringify(dayTotals([]))").value, "[]", "`JSON.stringify(dayTotals([]))` → আশা ছিল \"[]\"");
});
test("[l14/29-grid] ফল: weekTotal([[1], [2, 3]])", () => {
  assert.strictEqual(evalIn(F("grid.js"), "JSON.stringify(weekTotal([[1], [2, 3]]))").value, "6", "`JSON.stringify(weekTotal([[1], [2, 3]]))` → আশা ছিল \"6\"");
});
