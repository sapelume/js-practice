const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/mc2-bill] ফল: billLines([\"চাল\", \"ডাল\"], [12000, 13050])", () => {
  assert.strictEqual(evalIn(F("bill.js"), "JSON.stringify(billLines([\"চাল\", \"ডাল\"], [12000, 13050]))").value, "\"চাল: 120.00 টাকা\\nডাল: 130.50 টাকা\\nমোট: 250.50 টাকা\"", "`JSON.stringify(billLines([\"চাল\", \"ডাল\"], [12000, 13050]))` → আশা ছিল \"\\\"চাল: 120.00 টাকা\\\\nডাল: 130.50 টাকা\\\\nমোট: 250.50 টাকা\\\"\"");
});
test("[l14/mc2-bill] ফল: billLines([], [])", () => {
  assert.strictEqual(evalIn(F("bill.js"), "JSON.stringify(billLines([], []))").value, "\"মোট: 0.00 টাকা\"", "`JSON.stringify(billLines([], []))` → আশা ছিল \"\\\"মোট: 0.00 টাকা\\\"\"");
});
test("[l14/mc2-bill] ফল: billLines([\"চাল\"], [])", () => {
  assert.strictEqual(evalIn(F("bill.js"), "JSON.stringify(billLines([\"চাল\"], []))").value, "\"তালিকা মেলেনি\"", "`JSON.stringify(billLines([\"চাল\"], []))` → আশা ছিল \"\\\"তালিকা মেলেনি\\\"\"");
});
