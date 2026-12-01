const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/13-stats] ফল: total([12, 15, 10, 18, 20, 0, 22])", () => {
  assert.strictEqual(evalIn(F("stats.js"), "JSON.stringify(total([12, 15, 10, 18, 20, 0, 22]))").value, "97", "`JSON.stringify(total([12, 15, 10, 18, 20, 0, 22]))` → আশা ছিল \"97\"");
});
test("[l14/13-stats] ফল: total([])", () => {
  assert.strictEqual(evalIn(F("stats.js"), "JSON.stringify(total([]))").value, "0", "`JSON.stringify(total([]))` → আশা ছিল \"0\"");
});
test("[l14/13-stats] ফল: average([12, 15, 10, 18, 20, 0, 22])", () => {
  assert.strictEqual(evalIn(F("stats.js"), "JSON.stringify(average([12, 15, 10, 18, 20, 0, 22]))").value, "13.9", "`JSON.stringify(average([12, 15, 10, 18, 20, 0, 22]))` → আশা ছিল \"13.9\"");
});
test("[l14/13-stats] ফল: average([])", () => {
  assert.strictEqual(evalIn(F("stats.js"), "JSON.stringify(average([]))").value, "null", "`JSON.stringify(average([]))` → আশা ছিল \"null\"");
});
test("[l14/13-stats] ফল: maxOf([3, 9, 2])", () => {
  assert.strictEqual(evalIn(F("stats.js"), "JSON.stringify(maxOf([3, 9, 2]))").value, "9", "`JSON.stringify(maxOf([3, 9, 2]))` → আশা ছিল \"9\"");
});
test("[l14/13-stats] ফল: maxOf([-5, -2, -8])", () => {
  assert.strictEqual(evalIn(F("stats.js"), "JSON.stringify(maxOf([-5, -2, -8]))").value, "-2", "`JSON.stringify(maxOf([-5, -2, -8]))` → আশা ছিল \"-2\"");
});
test("[l14/13-stats] ফল: maxOf([])", () => {
  assert.strictEqual(evalIn(F("stats.js"), "JSON.stringify(maxOf([]))").value, "null", "`JSON.stringify(maxOf([]))` → আশা ছিল \"null\"");
});
