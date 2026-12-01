const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/debug-1] ফল: completeById(a, 1), যেখানে a = [{\"id\": 1, \"title\": \"বাজার করা\", \"prior", () => {
  assert.strictEqual(evalIn(F("tasks.js"), "(() => { const a = [{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}]; const r = completeById(a, 1); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"শেষ: বাজার করা\",[{\"id\":1,\"title\":\"বাজার করা\",\"priority\":\"high\",\"done\":true},{\"id\":2,\"title\":\"রান্না\",\"priority\":\"medium\",\"done\":true}]]", "`(() => { const a = [{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}]; const r = completeById(a, 1); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"শেষ: বাজার করা\\\",[{\\\"id\\\":1,\\\"title\\\":\\\"বাজার করা\\\",\\\"priority\\\":\\\"high\\\",\\\"done\\\":true},{\\\"id\\\":2,\\\"title\\\":\\\"রান্না\\\",\\\"priority\\\":\\\"medium\\\",\\\"done\\\":true}]]\"");
});
test("[l15/debug-1] ফল: completeById(a, 5), যেখানে a = [{\"id\": 1, \"title\": \"বাজার করা\", \"prior", () => {
  assert.strictEqual(evalIn(F("tasks.js"), "(() => { const a = [{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}]; const r = completeById(a, 5); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"এমন কাজ নেই\",[{\"id\":1,\"title\":\"বাজার করা\",\"priority\":\"high\",\"done\":false}]]", "`(() => { const a = [{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}]; const r = completeById(a, 5); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"এমন কাজ নেই\\\",[{\\\"id\\\":1,\\\"title\\\":\\\"বাজার করা\\\",\\\"priority\\\":\\\"high\\\",\\\"done\\\":false}]]\"");
});
