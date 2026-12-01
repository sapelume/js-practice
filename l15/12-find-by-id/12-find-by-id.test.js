const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/12-find-by-id] ফল: findById([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": ", () => {
  assert.strictEqual(evalIn(F("findid.js"), "JSON.stringify(findById([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false}], 2))").value, "{\"id\":2,\"title\":\"রান্না\",\"priority\":\"medium\",\"done\":true}", "`JSON.stringify(findById([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false}], 2))` → আশা ছিল \"{\\\"id\\\":2,\\\"title\\\":\\\"রান্না\\\",\\\"priority\\\":\\\"medium\\\",\\\"done\\\":true}\"");
});
test("[l15/12-find-by-id] ফল: findById([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": ", () => {
  assert.strictEqual(evalIn(F("findid.js"), "JSON.stringify(findById([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false}], 9))").value, "null", "`JSON.stringify(findById([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false}], 9))` → আশা ছিল \"null\"");
});
test("[l15/12-find-by-id] ফল: findById([], 1)", () => {
  assert.strictEqual(evalIn(F("findid.js"), "JSON.stringify(findById([], 1))").value, "null", "`JSON.stringify(findById([], 1))` → আশা ছিল \"null\"");
});
