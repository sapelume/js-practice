const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/05-complete] ফল: completeTask(a, \"10:00\"), যেখানে a = {\"title\": \"বাজার\", \"done\": false}", () => {
  assert.strictEqual(evalIn(F("complete.js"), "(() => { const a = {\"title\": \"বাজার\", \"done\": false}; const r = completeTask(a, \"10:00\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"title\":\"বাজার\",\"done\":true,\"doneAt\":\"10:00\"},{\"title\":\"বাজার\",\"done\":true,\"doneAt\":\"10:00\"}]", "`(() => { const a = {\"title\": \"বাজার\", \"done\": false}; const r = completeTask(a, \"10:00\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"title\\\":\\\"বাজার\\\",\\\"done\\\":true,\\\"doneAt\\\":\\\"10:00\\\"},{\\\"title\\\":\\\"বাজার\\\",\\\"done\\\":true,\\\"doneAt\\\":\\\"10:00\\\"}]\"");
});
test("[l15/05-complete] ফল: completeTask(a, \"13:30\"), যেখানে a = {\"title\": \"রান্না\", \"done\": true}", () => {
  assert.strictEqual(evalIn(F("complete.js"), "(() => { const a = {\"title\": \"রান্না\", \"done\": true}; const r = completeTask(a, \"13:30\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"title\":\"রান্না\",\"done\":true,\"doneAt\":\"13:30\"},{\"title\":\"রান্না\",\"done\":true,\"doneAt\":\"13:30\"}]", "`(() => { const a = {\"title\": \"রান্না\", \"done\": true}; const r = completeTask(a, \"13:30\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"title\\\":\\\"রান্না\\\",\\\"done\\\":true,\\\"doneAt\\\":\\\"13:30\\\"},{\\\"title\\\":\\\"রান্না\\\",\\\"done\\\":true,\\\"doneAt\\\":\\\"13:30\\\"}]\"");
});
