const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/09-list] ফল: printTasks([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\"", () => {
  assert.strictEqual(evalIn(F("list.js"), "JSON.stringify(printTasks([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false}]))").value, "\"1. বাজার করা ☐\\n2. রান্না ☑\\n3. হিসাব মেলানো ☐\"", "`JSON.stringify(printTasks([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false}]))` → আশা ছিল \"\\\"1. বাজার করা ☐\\\\n2. রান্না ☑\\\\n3. হিসাব মেলানো ☐\\\"\"");
});
test("[l15/09-list] ফল: printTasks([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\":", () => {
  assert.strictEqual(evalIn(F("list.js"), "JSON.stringify(printTasks([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}]))").value, "\"2. রান্না ☑\"", "`JSON.stringify(printTasks([{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}]))` → আশা ছিল \"\\\"2. রান্না ☑\\\"\"");
});
test("[l15/09-list] ফল: printTasks([])", () => {
  assert.strictEqual(evalIn(F("list.js"), "JSON.stringify(printTasks([]))").value, "\"আজ কোনো কাজ নেই\"", "`JSON.stringify(printTasks([]))` → আশা ছিল \"\\\"আজ কোনো কাজ নেই\\\"\"");
});
