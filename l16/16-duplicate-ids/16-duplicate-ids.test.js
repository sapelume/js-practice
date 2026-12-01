const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/16-duplicate-ids] ফল: hasDuplicateIds([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"", () => {
  assert.strictEqual(evalIn(F("dupid.js"), "JSON.stringify(hasDuplicateIds([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))").value, "false", "`JSON.stringify(hasDuplicateIds([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))` → আশা ছিল \"false\"");
});
test("[l16/16-duplicate-ids] ফল: hasDuplicateIds([{\"id\": 1}, {\"id\": 2}, {\"id\": 1}])", () => {
  assert.strictEqual(evalIn(F("dupid.js"), "JSON.stringify(hasDuplicateIds([{\"id\": 1}, {\"id\": 2}, {\"id\": 1}]))").value, "true", "`JSON.stringify(hasDuplicateIds([{\"id\": 1}, {\"id\": 2}, {\"id\": 1}]))` → আশা ছিল \"true\"");
});
test("[l16/16-duplicate-ids] ফল: hasDuplicateIds([])", () => {
  assert.strictEqual(evalIn(F("dupid.js"), "JSON.stringify(hasDuplicateIds([]))").value, "false", "`JSON.stringify(hasDuplicateIds([]))` → আশা ছিল \"false\"");
});
