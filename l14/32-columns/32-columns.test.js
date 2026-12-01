const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/32-columns] ফল: slotTotals([[5, 4, 3], [6, 4, 5], [4, 5, 6]])", () => {
  assert.strictEqual(evalIn(F("columns.js"), "JSON.stringify(slotTotals([[5, 4, 3], [6, 4, 5], [4, 5, 6]]))").value, "[15,13,14]", "`JSON.stringify(slotTotals([[5, 4, 3], [6, 4, 5], [4, 5, 6]]))` → আশা ছিল \"[15,13,14]\"");
});
test("[l14/32-columns] ফল: slotTotals([])", () => {
  assert.strictEqual(evalIn(F("columns.js"), "JSON.stringify(slotTotals([]))").value, "[]", "`JSON.stringify(slotTotals([]))` → আশা ছিল \"[]\"");
});
test("[l14/32-columns] ফল: slotTotals([[1, 2]])", () => {
  assert.strictEqual(evalIn(F("columns.js"), "JSON.stringify(slotTotals([[1, 2]]))").value, "[1,2]", "`JSON.stringify(slotTotals([[1, 2]]))` → আশা ছিল \"[1,2]\"");
});
