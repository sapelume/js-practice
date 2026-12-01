const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/20-count-by] ফল: countBy([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": f", () => {
  assert.strictEqual(evalIn(F("countby.js"), "JSON.stringify(countBy([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))").value, "{\"high\":2,\"medium\":1,\"low\":1}", "`JSON.stringify(countBy([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))` → আশা ছিল \"{\\\"high\\\":2,\\\"medium\\\":1,\\\"low\\\":1}\"");
});
test("[l16/20-count-by] ফল: countBy([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": tr", () => {
  assert.strictEqual(evalIn(F("countby.js"), "JSON.stringify(countBy([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}]))").value, "{\"medium\":1}", "`JSON.stringify(countBy([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}]))` → আশা ছিল \"{\\\"medium\\\":1}\"");
});
test("[l16/20-count-by] ফল: countBy([])", () => {
  assert.strictEqual(evalIn(F("countby.js"), "JSON.stringify(countBy([]))").value, "{}", "`JSON.stringify(countBy([]))` → আশা ছিল \"{}\"");
});
