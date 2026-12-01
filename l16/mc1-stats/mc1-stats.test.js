const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/mc1-stats] ফল: stats([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": fal", () => {
  assert.strictEqual(evalIn(F("stats.js"), "JSON.stringify(stats([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))").value, "{\"total\":4,\"done\":1,\"pending\":3,\"percent\":25}", "`JSON.stringify(stats([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))` → আশা ছিল \"{\\\"total\\\":4,\\\"done\\\":1,\\\"pending\\\":3,\\\"percent\\\":25}\"");
});
test("[l16/mc1-stats] ফল: stats([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true", () => {
  assert.strictEqual(evalIn(F("stats.js"), "JSON.stringify(stats([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}]))").value, "{\"total\":1,\"done\":1,\"pending\":0,\"percent\":100}", "`JSON.stringify(stats([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}]))` → আশা ছিল \"{\\\"total\\\":1,\\\"done\\\":1,\\\"pending\\\":0,\\\"percent\\\":100}\"");
});
test("[l16/mc1-stats] ফল: stats([])", () => {
  assert.strictEqual(evalIn(F("stats.js"), "JSON.stringify(stats([]))").value, "{\"total\":0,\"done\":0,\"pending\":0,\"percent\":0}", "`JSON.stringify(stats([]))` → আশা ছিল \"{\\\"total\\\":0,\\\"done\\\":0,\\\"pending\\\":0,\\\"percent\\\":0}\"");
});
