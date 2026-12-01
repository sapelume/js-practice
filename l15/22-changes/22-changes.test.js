const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/22-changes] ফল: withChanges({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\"", () => {
  assert.strictEqual(evalIn(F("changes.js"), "JSON.stringify(withChanges({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"done\": true}))").value, "{\"id\":1,\"title\":\"বাজার করা\",\"priority\":\"high\",\"done\":true}", "`JSON.stringify(withChanges({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, {\"done\": true}))` → আশা ছিল \"{\\\"id\\\":1,\\\"title\\\":\\\"বাজার করা\\\",\\\"priority\\\":\\\"high\\\",\\\"done\\\":true}\"");
});
test("[l15/22-changes] ফল: withChanges({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\":", () => {
  assert.strictEqual(evalIn(F("changes.js"), "JSON.stringify(withChanges({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"priority\": \"high\", \"title\": \"দুপুরের রান্না\"}))").value, "{\"id\":2,\"title\":\"দুপুরের রান্না\",\"priority\":\"high\",\"done\":true}", "`JSON.stringify(withChanges({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, {\"priority\": \"high\", \"title\": \"দুপুরের রান্না\"}))` → আশা ছিল \"{\\\"id\\\":2,\\\"title\\\":\\\"দুপুরের রান্না\\\",\\\"priority\\\":\\\"high\\\",\\\"done\\\":true}\"");
});
test("[l15/22-changes] ফল: withChanges(a, {\"done\": true}), যেখানে a = {\"id\": 1, \"title\": \"বাজার ক", () => {
  assert.strictEqual(evalIn(F("changes.js"), "(() => { const a = {\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}; const r = withChanges(a, {\"done\": true}); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"id\":1,\"title\":\"বাজার করা\",\"priority\":\"high\",\"done\":true},{\"id\":1,\"title\":\"বাজার করা\",\"priority\":\"high\",\"done\":false}]", "`(() => { const a = {\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}; const r = withChanges(a, {\"done\": true}); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"id\\\":1,\\\"title\\\":\\\"বাজার করা\\\",\\\"priority\\\":\\\"high\\\",\\\"done\\\":true},{\\\"id\\\":1,\\\"title\\\":\\\"বাজার করা\\\",\\\"priority\\\":\\\"high\\\",\\\"done\\\":false}]\"");
});
