const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/debug-3] ফল: prepareSave(a), যেখানে a = [{\"id\": 1, \"title\": \"বাজার\", \"done\": true, ", () => {
  assert.strictEqual(evalIn(F("save.js"), "(() => { const a = [{\"id\": 1, \"title\": \"বাজার\", \"done\": true, \"doneAt\": \"10:00\"}, {\"id\": 2, \"title\": \"রান্না\", \"done\": false}]; const r = prepareSave(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"[{\\\"id\\\":1,\\\"title\\\":\\\"বাজার\\\",\\\"done\\\":true},{\\\"id\\\":2,\\\"title\\\":\\\"রান্না\\\",\\\"done\\\":false}]\",[{\"id\":1,\"title\":\"বাজার\",\"done\":true,\"doneAt\":\"10:00\"},{\"id\":2,\"title\":\"রান্না\",\"done\":false}]]", "`(() => { const a = [{\"id\": 1, \"title\": \"বাজার\", \"done\": true, \"doneAt\": \"10:00\"}, {\"id\": 2, \"title\": \"রান্না\", \"done\": false}]; const r = prepareSave(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"[{\\\\\\\"id\\\\\\\":1,\\\\\\\"title\\\\\\\":\\\\\\\"বাজার\\\\\\\",\\\\\\\"done\\\\\\\":true},{\\\\\\\"id\\\\\\\":2,\\\\\\\"title\\\\\\\":\\\\\\\"রান্না\\\\\\\",\\\\\\\"done\\\\\\\":false}]\\\",[{\\\"id\\\":1,\\\"title\\\":\\\"বাজার\\\",\\\"done\\\":true,\\\"doneAt\\\":\\\"10:00\\\"},{\\\"id\\\":2,\\\"title\\\":\\\"রান্না\\\",\\\"done\\\":false}]]\"");
});
test("[l15/debug-3] ফল: summaryFrom(\"[{\\\"id\\\":1},{\\\"id\\\":2}]\")", () => {
  assert.strictEqual(evalIn(F("save.js"), "JSON.stringify(summaryFrom(\"[{\\\"id\\\":1},{\\\"id\\\":2}]\"))").value, "\"2টা কাজ\"", "`JSON.stringify(summaryFrom(\"[{\\\"id\\\":1},{\\\"id\\\":2}]\"))` → আশা ছিল \"\\\"2টা কাজ\\\"\"");
});
