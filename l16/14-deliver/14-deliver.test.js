const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/14-deliver] ফল: canDeliver([{\"phone\": \"01711111111\"}, {\"phone\": \"01822222222\"}])", () => {
  assert.strictEqual(evalIn(F("deliver.js"), "JSON.stringify(canDeliver([{\"phone\": \"01711111111\"}, {\"phone\": \"01822222222\"}]))").value, "true", "`JSON.stringify(canDeliver([{\"phone\": \"01711111111\"}, {\"phone\": \"01822222222\"}]))` → আশা ছিল \"true\"");
});
test("[l16/14-deliver] ফল: canDeliver([{\"phone\": \"01711111111\"}, {}])", () => {
  assert.strictEqual(evalIn(F("deliver.js"), "JSON.stringify(canDeliver([{\"phone\": \"01711111111\"}, {}]))").value, "false", "`JSON.stringify(canDeliver([{\"phone\": \"01711111111\"}, {}]))` → আশা ছিল \"false\"");
});
test("[l16/14-deliver] ফল: canDeliver([{\"phone\": \"0171111\"}])", () => {
  assert.strictEqual(evalIn(F("deliver.js"), "JSON.stringify(canDeliver([{\"phone\": \"0171111\"}]))").value, "false", "`JSON.stringify(canDeliver([{\"phone\": \"0171111\"}]))` → আশা ছিল \"false\"");
});
test("[l16/14-deliver] ফল: canDeliver([])", () => {
  assert.strictEqual(evalIn(F("deliver.js"), "JSON.stringify(canDeliver([]))").value, "false", "`JSON.stringify(canDeliver([]))` → আশা ছিল \"false\"");
});
