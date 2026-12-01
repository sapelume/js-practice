const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/21-sort-prices] ফল: cheapFirst([120, 90, 1000, 15])", () => {
  assert.strictEqual(evalIn(F("sortprices.js"), "JSON.stringify(cheapFirst([120, 90, 1000, 15]))").value, "[15,90,120,1000]", "`JSON.stringify(cheapFirst([120, 90, 1000, 15]))` → আশা ছিল \"[15,90,120,1000]\"");
});
test("[l16/21-sort-prices] ফল: expensiveFirst([120, 90, 1000, 15])", () => {
  assert.strictEqual(evalIn(F("sortprices.js"), "JSON.stringify(expensiveFirst([120, 90, 1000, 15]))").value, "[1000,120,90,15]", "`JSON.stringify(expensiveFirst([120, 90, 1000, 15]))` → আশা ছিল \"[1000,120,90,15]\"");
});
test("[l16/21-sort-prices] ফল: cheapFirst(a), যেখানে a = [30, 10, 20]", () => {
  assert.strictEqual(evalIn(F("sortprices.js"), "(() => { const a = [30, 10, 20]; const r = cheapFirst(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[10,20,30],[30,10,20]]", "`(() => { const a = [30, 10, 20]; const r = cheapFirst(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[10,20,30],[30,10,20]]\"");
});
