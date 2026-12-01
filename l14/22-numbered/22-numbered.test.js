const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/22-numbered] ফল: numbered([\"চাল\", \"ডাল\"])", () => {
  assert.strictEqual(evalIn(F("numbered.js"), "JSON.stringify(numbered([\"চাল\", \"ডাল\"]))").value, "\"1. চাল\\n2. ডাল\"", "`JSON.stringify(numbered([\"চাল\", \"ডাল\"]))` → আশা ছিল \"\\\"1. চাল\\\\n2. ডাল\\\"\"");
});
test("[l14/22-numbered] ফল: numbered([])", () => {
  assert.strictEqual(evalIn(F("numbered.js"), "JSON.stringify(numbered([]))").value, "\"(খালি)\"", "`JSON.stringify(numbered([]))` → আশা ছিল \"\\\"(খালি)\\\"\"");
});
test("[l14/22-numbered] ফল: numbered([\"একটা\"])", () => {
  assert.strictEqual(evalIn(F("numbered.js"), "JSON.stringify(numbered([\"একটা\"]))").value, "\"1. একটা\"", "`JSON.stringify(numbered([\"একটা\"]))` → আশা ছিল \"\\\"1. একটা\\\"\"");
});
