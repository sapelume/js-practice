const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/12-search] ফল: search([{\"title\": \"Bazar list\"}, {\"title\": \"রান্না\"}, {\"title\": \"bazar", () => {
  assert.strictEqual(evalIn(F("search.js"), "JSON.stringify(search([{\"title\": \"Bazar list\"}, {\"title\": \"রান্না\"}, {\"title\": \"bazar bill\"}], \" BAZAR \"))").value, "[\"Bazar list\",\"bazar bill\"]", "`JSON.stringify(search([{\"title\": \"Bazar list\"}, {\"title\": \"রান্না\"}, {\"title\": \"bazar bill\"}], \" BAZAR \"))` → আশা ছিল \"[\\\"Bazar list\\\",\\\"bazar bill\\\"]\"");
});
test("[l16/12-search] ফল: search([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": fa", () => {
  assert.strictEqual(evalIn(F("search.js"), "JSON.stringify(search([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}], \"বিল\"))").value, "[\"গ্যাসের বিল\"]", "`JSON.stringify(search([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, {\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}], \"বিল\"))` → আশা ছিল \"[\\\"গ্যাসের বিল\\\"]\"");
});
test("[l16/12-search] ফল: search([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": fa", () => {
  assert.strictEqual(evalIn(F("search.js"), "JSON.stringify(search([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}], \"  \"))").value, "[\"বাজার করা\",\"রান্না\"]", "`JSON.stringify(search([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}], \"  \"))` → আশা ছিল \"[\\\"বাজার করা\\\",\\\"রান্না\\\"]\"");
});
