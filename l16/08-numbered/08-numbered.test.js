const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/08-numbered] ফল: numbered([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": ", () => {
  assert.strictEqual(evalIn(F("numbered.js"), "JSON.stringify(numbered([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}]))").value, "\"1. বাজার করা (high)\\n2. রান্না (medium)\\n3. হিসাব মেলানো (low)\"", "`JSON.stringify(numbered([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}]))` → আশা ছিল \"\\\"1. বাজার করা (high)\\\\n2. রান্না (medium)\\\\n3. হিসাব মেলানো (low)\\\"\"");
});
test("[l16/08-numbered] ফল: numbered([])", () => {
  assert.strictEqual(evalIn(F("numbered.js"), "JSON.stringify(numbered([]))").value, "\"\"", "`JSON.stringify(numbered([]))` → আশা ছিল \"\\\"\\\"\"");
});
