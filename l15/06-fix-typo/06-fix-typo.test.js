const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/06-fix-typo] ফল: finishTask(a), যেখানে a = {\"title\": \"বাজার\", \"done\": false}", () => {
  assert.strictEqual(evalIn(F("typo.js"), "(() => { const a = {\"title\": \"বাজার\", \"done\": false}; const r = finishTask(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"title\":\"বাজার\",\"done\":true},{\"title\":\"বাজার\",\"done\":true}]", "`(() => { const a = {\"title\": \"বাজার\", \"done\": false}; const r = finishTask(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"title\\\":\\\"বাজার\\\",\\\"done\\\":true},{\\\"title\\\":\\\"বাজার\\\",\\\"done\\\":true}]\"");
});
test("[l15/06-fix-typo] ফল: reopenTask(a), যেখানে a = {\"title\": \"রান্না\", \"done\": true}", () => {
  assert.strictEqual(evalIn(F("typo.js"), "(() => { const a = {\"title\": \"রান্না\", \"done\": true}; const r = reopenTask(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"title\":\"রান্না\",\"done\":false},{\"title\":\"রান্না\",\"done\":false}]", "`(() => { const a = {\"title\": \"রান্না\", \"done\": true}; const r = reopenTask(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"title\\\":\\\"রান্না\\\",\\\"done\\\":false},{\\\"title\\\":\\\"রান্না\\\",\\\"done\\\":false}]\"");
});
