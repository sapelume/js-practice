const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/debug-1] ফল: todayList([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\":", () => {
  assert.strictEqual(evalIn(F("today.js"), "JSON.stringify(todayList([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))").value, "[\"☐ বাজার করা\",\"☐ হিসাব মেলানো\",\"☐ গ্যাসের বিল\"]", "`JSON.stringify(todayList([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}]))` → আশা ছিল \"[\\\"☐ বাজার করা\\\",\\\"☐ হিসাব মেলানো\\\",\\\"☐ গ্যাসের বিল\\\"]\"");
});
test("[l16/debug-1] ফল: todayList([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": ", () => {
  assert.strictEqual(evalIn(F("today.js"), "JSON.stringify(todayList([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}]))").value, "[]", "`JSON.stringify(todayList([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}]))` → আশা ছিল \"[]\"");
});
