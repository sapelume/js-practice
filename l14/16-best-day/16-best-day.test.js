const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/16-best-day] ফল: bestDay([12, 15, 10, 18, 20, 0, 22])", () => {
  assert.strictEqual(evalIn(F("bestday.js"), "JSON.stringify(bestDay([12, 15, 10, 18, 20, 0, 22]))").value, "\"দিন 7\"", "`JSON.stringify(bestDay([12, 15, 10, 18, 20, 0, 22]))` → আশা ছিল \"\\\"দিন 7\\\"\"");
});
test("[l14/16-best-day] ফল: bestDay([5, 9, 9])", () => {
  assert.strictEqual(evalIn(F("bestday.js"), "JSON.stringify(bestDay([5, 9, 9]))").value, "\"দিন 2\"", "`JSON.stringify(bestDay([5, 9, 9]))` → আশা ছিল \"\\\"দিন 2\\\"\"");
});
test("[l14/16-best-day] ফল: bestDay([-3, -1])", () => {
  assert.strictEqual(evalIn(F("bestday.js"), "JSON.stringify(bestDay([-3, -1]))").value, "\"দিন 2\"", "`JSON.stringify(bestDay([-3, -1]))` → আশা ছিল \"\\\"দিন 2\\\"\"");
});
test("[l14/16-best-day] ফল: bestDay([])", () => {
  assert.strictEqual(evalIn(F("bestday.js"), "JSON.stringify(bestDay([]))").value, "null", "`JSON.stringify(bestDay([]))` → আশা ছিল \"null\"");
});
