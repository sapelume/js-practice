const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/02-last] ফল: lastOf([1, 2, 3])", () => {
  assert.strictEqual(evalIn(F("last.js"), "JSON.stringify(lastOf([1, 2, 3]))").value, "3", "`JSON.stringify(lastOf([1, 2, 3]))` → আশা ছিল \"3\"");
});
test("[l14/02-last] ফল: lastOf([\"ক\"])", () => {
  assert.strictEqual(evalIn(F("last.js"), "JSON.stringify(lastOf([\"ক\"]))").value, "\"ক\"", "`JSON.stringify(lastOf([\"ক\"]))` → আশা ছিল \"\\\"ক\\\"\"");
});
test("[l14/02-last] ফল: lastOf([])", () => {
  assert.strictEqual(evalIn(F("last.js"), "JSON.stringify(lastOf([]))").value, "null", "`JSON.stringify(lastOf([]))` → আশা ছিল \"null\"");
});
test("[l14/02-last] ফল: lastOf([\"বাজার\", \"রান্না\"])", () => {
  assert.strictEqual(evalIn(F("last.js"), "JSON.stringify(lastOf([\"বাজার\", \"রান্না\"]))").value, "\"রান্না\"", "`JSON.stringify(lastOf([\"বাজার\", \"রান্না\"]))` → আশা ছিল \"\\\"রান্না\\\"\"");
});
