const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/06-fix-map] ফল: withDelivery([120, 150])", () => {
  assert.strictEqual(evalIn(F("fixmap.js"), "JSON.stringify(withDelivery([120, 150]))").value, "[150,180]", "`JSON.stringify(withDelivery([120, 150]))` → আশা ছিল \"[150,180]\"");
});
test("[l16/06-fix-map] ফল: withDelivery([])", () => {
  assert.strictEqual(evalIn(F("fixmap.js"), "JSON.stringify(withDelivery([]))").value, "[]", "`JSON.stringify(withDelivery([]))` → আশা ছিল \"[]\"");
});
