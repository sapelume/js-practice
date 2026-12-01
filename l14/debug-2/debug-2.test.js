const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/debug-2] ফল: average([10, 20])", () => {
  assert.strictEqual(evalIn(F("avg.js"), "JSON.stringify(average([10, 20]))").value, "15", "`JSON.stringify(average([10, 20]))` → আশা ছিল \"15\"");
});
test("[l14/debug-2] ফল: average([12, 15, 10])", () => {
  assert.strictEqual(evalIn(F("avg.js"), "JSON.stringify(average([12, 15, 10]))").value, "12.3", "`JSON.stringify(average([12, 15, 10]))` → আশা ছিল \"12.3\"");
});
test("[l14/debug-2] ফল: average([])", () => {
  assert.strictEqual(evalIn(F("avg.js"), "JSON.stringify(average([]))").value, "null", "`JSON.stringify(average([]))` → আশা ছিল \"null\"");
});
