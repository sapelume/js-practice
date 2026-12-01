const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/01-describe] ফল: describe({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": f", () => {
  assert.strictEqual(evalIn(F("describe.js"), "JSON.stringify(describe({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}))").value, "\"বাজার করা (high)\"", "`JSON.stringify(describe({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}))` → আশা ছিল \"\\\"বাজার করা (high)\\\"\"");
});
test("[l15/01-describe] ফল: describe({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": tr", () => {
  assert.strictEqual(evalIn(F("describe.js"), "JSON.stringify(describe({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}))").value, "\"রান্না (medium)\"", "`JSON.stringify(describe({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}))` → আশা ছিল \"\\\"রান্না (medium)\\\"\"");
});
test("[l15/01-describe] ফল: describe({\"title\": \"ঘর গোছানো\", \"priority\": \"low\"})", () => {
  assert.strictEqual(evalIn(F("describe.js"), "JSON.stringify(describe({\"title\": \"ঘর গোছানো\", \"priority\": \"low\"}))").value, "\"ঘর গোছানো (low)\"", "`JSON.stringify(describe({\"title\": \"ঘর গোছানো\", \"priority\": \"low\"}))` → আশা ছিল \"\\\"ঘর গোছানো (low)\\\"\"");
});
