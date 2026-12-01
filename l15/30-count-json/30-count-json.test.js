const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/30-count-json] ফল: countOpen(\"[{\\\"id\\\": 1, \\\"title\\\": \\\"বাজার করা\\\", \\\"priority\\\": \\\"high", () => {
  assert.strictEqual(evalIn(F("countjson.js"), "JSON.stringify(countOpen(\"[{\\\"id\\\": 1, \\\"title\\\": \\\"বাজার করা\\\", \\\"priority\\\": \\\"high\\\", \\\"done\\\": false}, {\\\"id\\\": 2, \\\"title\\\": \\\"রান্না\\\", \\\"priority\\\": \\\"medium\\\", \\\"done\\\": true}, {\\\"id\\\": 3, \\\"title\\\": \\\"হিসাব মেলানো\\\", \\\"priority\\\": \\\"low\\\", \\\"done\\\": false}]\"))").value, "2", "`JSON.stringify(countOpen(\"[{\\\"id\\\": 1, \\\"title\\\": \\\"বাজার করা\\\", \\\"priority\\\": \\\"high\\\", \\\"done\\\": false}, {\\\"id\\\": 2, \\\"title\\\": \\\"রান্না\\\", \\\"priority\\\": \\\"medium\\\", \\\"done\\\": true}, {\\\"id\\\": 3, \\\"title\\\": \\\"হিসাব মেলানো\\\", \\\"priority\\\": \\\"low\\\", \\\"done\\\": false}]\"))` → আশা ছিল \"2\"");
});
test("[l15/30-count-json] ফল: countOpen(\"[]\")", () => {
  assert.strictEqual(evalIn(F("countjson.js"), "JSON.stringify(countOpen(\"[]\"))").value, "0", "`JSON.stringify(countOpen(\"[]\"))` → আশা ছিল \"0\"");
});
