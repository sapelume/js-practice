const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/13-checks] ফল: anyUrgent([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\":", () => {
  assert.strictEqual(evalIn(F("checks.js"), "JSON.stringify(anyUrgent([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))").value, "true", "`JSON.stringify(anyUrgent([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))` → আশা ছিল \"true\"");
});
test("[l16/13-checks] ফল: anyUrgent([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": ", () => {
  assert.strictEqual(evalIn(F("checks.js"), "JSON.stringify(anyUrgent([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}]))").value, "false", "`JSON.stringify(anyUrgent([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}]))` → আশা ছিল \"false\"");
});
test("[l16/13-checks] ফল: allDone([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": f", () => {
  assert.strictEqual(evalIn(F("checks.js"), "JSON.stringify(allDone([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))").value, "false", "`JSON.stringify(allDone([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))` → আশা ছিল \"false\"");
});
test("[l16/13-checks] ফল: allDone([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": tr", () => {
  assert.strictEqual(evalIn(F("checks.js"), "JSON.stringify(allDone([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}]))").value, "true", "`JSON.stringify(allDone([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}]))` → আশা ছিল \"true\"");
});
test("[l16/13-checks] ফল: allDone([])", () => {
  assert.strictEqual(evalIn(F("checks.js"), "JSON.stringify(allDone([]))").value, "false", "`JSON.stringify(allDone([]))` → আশা ছিল \"false\"");
});
