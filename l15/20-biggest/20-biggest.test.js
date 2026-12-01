const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/20-biggest] ফল: biggest({\"বাজার\": 5000, \"গ্যাস\": 1200, \"প্যাকেট\": 300})", () => {
  assert.strictEqual(evalIn(F("biggest.js"), "JSON.stringify(biggest({\"বাজার\": 5000, \"গ্যাস\": 1200, \"প্যাকেট\": 300}))").value, "\"বাজার\"", "`JSON.stringify(biggest({\"বাজার\": 5000, \"গ্যাস\": 1200, \"প্যাকেট\": 300}))` → আশা ছিল \"\\\"বাজার\\\"\"");
});
test("[l15/20-biggest] ফল: biggest({\"ক\": 10, \"খ\": 10})", () => {
  assert.strictEqual(evalIn(F("biggest.js"), "JSON.stringify(biggest({\"ক\": 10, \"খ\": 10}))").value, "\"ক\"", "`JSON.stringify(biggest({\"ক\": 10, \"খ\": 10}))` → আশা ছিল \"\\\"ক\\\"\"");
});
test("[l15/20-biggest] ফল: biggest({})", () => {
  assert.strictEqual(evalIn(F("biggest.js"), "JSON.stringify(biggest({}))").value, "null", "`JSON.stringify(biggest({}))` → আশা ছিল \"null\"");
});
