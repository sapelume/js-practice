const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/36-first-repeat] ফল: firstRepeat([\"017\", \"018\", \"019\", \"018\", \"017\"])", () => {
  assert.strictEqual(evalIn(F("repeat.js"), "JSON.stringify(firstRepeat([\"017\", \"018\", \"019\", \"018\", \"017\"]))").value, "\"018\"", "`JSON.stringify(firstRepeat([\"017\", \"018\", \"019\", \"018\", \"017\"]))` → আশা ছিল \"\\\"018\\\"\"");
});
test("[l16/36-first-repeat] ফল: firstRepeat([\"017\", \"018\"])", () => {
  assert.strictEqual(evalIn(F("repeat.js"), "JSON.stringify(firstRepeat([\"017\", \"018\"]))").value, "null", "`JSON.stringify(firstRepeat([\"017\", \"018\"]))` → আশা ছিল \"null\"");
});
test("[l16/36-first-repeat] ফল: firstRepeat([])", () => {
  assert.strictEqual(evalIn(F("repeat.js"), "JSON.stringify(firstRepeat([]))").value, "null", "`JSON.stringify(firstRepeat([]))` → আশা ছিল \"null\"");
});
