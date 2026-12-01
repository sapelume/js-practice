const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/10-count-done] ফল: progress([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": ", () => {
  assert.strictEqual(evalIn(F("count.js"), "JSON.stringify(progress([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false}]))").value, "\"3টার মধ্যে 1টা শেষ\"", "`JSON.stringify(progress([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false}]))` → আশা ছিল \"\\\"3টার মধ্যে 1টা শেষ\\\"\"");
});
test("[l15/10-count-done] ফল: progress([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": t", () => {
  assert.strictEqual(evalIn(F("count.js"), "JSON.stringify(progress([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": true}]))").value, "\"2টার মধ্যে 2টা শেষ\"", "`JSON.stringify(progress([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": true}]))` → আশা ছিল \"\\\"2টার মধ্যে 2টা শেষ\\\"\"");
});
test("[l15/10-count-done] ফল: progress([])", () => {
  assert.strictEqual(evalIn(F("count.js"), "JSON.stringify(progress([]))").value, "\"0টার মধ্যে 0টা শেষ\"", "`JSON.stringify(progress([]))` → আশা ছিল \"\\\"0টার মধ্যে 0টা শেষ\\\"\"");
});
