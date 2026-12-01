const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/mc3-group] ফল: groupByPriority([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"", () => {
  assert.strictEqual(evalIn(F("group.js"), "JSON.stringify(groupByPriority([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false}]))").value, "{\"high\":[\"বাজার করা\"],\"medium\":[\"রান্না\"],\"low\":[\"হিসাব মেলানো\"]}", "`JSON.stringify(groupByPriority([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false}]))` → আশা ছিল \"{\\\"high\\\":[\\\"বাজার করা\\\"],\\\"medium\\\":[\\\"রান্না\\\"],\\\"low\\\":[\\\"হিসাব মেলানো\\\"]}\"");
});
test("[l15/mc3-group] ফল: groupByPriority([])", () => {
  assert.strictEqual(evalIn(F("group.js"), "JSON.stringify(groupByPriority([]))").value, "{\"high\":[],\"medium\":[],\"low\":[]}", "`JSON.stringify(groupByPriority([]))` → আশা ছিল \"{\\\"high\\\":[],\\\"medium\\\":[],\\\"low\\\":[]}\"");
});
