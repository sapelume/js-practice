const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/25-pure-done] ফল: markDone(a), যেখানে a = {\"title\": \"বাজার\", \"done\": false}", () => {
  assert.strictEqual(evalIn(F("puredone.js"), "(() => { const a = {\"title\": \"বাজার\", \"done\": false}; const r = markDone(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"title\":\"বাজার\",\"done\":true},{\"title\":\"বাজার\",\"done\":false}]", "`(() => { const a = {\"title\": \"বাজার\", \"done\": false}; const r = markDone(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"title\\\":\\\"বাজার\\\",\\\"done\\\":true},{\\\"title\\\":\\\"বাজার\\\",\\\"done\\\":false}]\"");
});
test("[l15/25-pure-done] ফল: markDone(a), যেখানে a = {\"title\": \"রান্না\", \"done\": true}", () => {
  assert.strictEqual(evalIn(F("puredone.js"), "(() => { const a = {\"title\": \"রান্না\", \"done\": true}; const r = markDone(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"title\":\"রান্না\",\"done\":true},{\"title\":\"রান্না\",\"done\":true}]", "`(() => { const a = {\"title\": \"রান্না\", \"done\": true}; const r = markDone(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"title\\\":\\\"রান্না\\\",\\\"done\\\":true},{\\\"title\\\":\\\"রান্না\\\",\\\"done\\\":true}]\"");
});
test("[l15/25-pure-done] code-এর নিয়ম: আসল task-এ task.done = লিখবে না।", () => {
  assert.doesNotMatch(source(F("puredone.js")), /task\.done\s*=/, "আসল task-এ task.done = লিখবে না।");
});
