const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/26-fix-backup] ফল: editTitle(a, \"সাপ্তাহিক বাজার\"), যেখানে a = {\"title\": \"বাজার\", \"done\":", () => {
  assert.strictEqual(evalIn(F("backup.js"), "(() => { const a = {\"title\": \"বাজার\", \"done\": false}; const r = editTitle(a, \"সাপ্তাহিক বাজার\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"title\":\"সাপ্তাহিক বাজার\",\"done\":false},{\"title\":\"বাজার\",\"done\":false}]", "`(() => { const a = {\"title\": \"বাজার\", \"done\": false}; const r = editTitle(a, \"সাপ্তাহিক বাজার\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"title\\\":\\\"সাপ্তাহিক বাজার\\\",\\\"done\\\":false},{\\\"title\\\":\\\"বাজার\\\",\\\"done\\\":false}]\"");
});
