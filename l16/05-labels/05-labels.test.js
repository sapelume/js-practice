const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/05-labels] ফল: labels([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": fa", () => {
  assert.strictEqual(evalIn(F("labels.js"), "JSON.stringify(labels([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}]))").value, "[\"☐ বাজার করা\",\"☑ রান্না\",\"☐ হিসাব মেলানো\"]", "`JSON.stringify(labels([{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, {\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, {\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}]))` → আশা ছিল \"[\\\"☐ বাজার করা\\\",\\\"☑ রান্না\\\",\\\"☐ হিসাব মেলানো\\\"]\"");
});
test("[l16/05-labels] ফল: labels([])", () => {
  assert.strictEqual(evalIn(F("labels.js"), "JSON.stringify(labels([]))").value, "[]", "`JSON.stringify(labels([]))` → আশা ছিল \"[]\"");
});
test("[l16/05-labels] ফল: labels(a), যেখানে a = [{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"mediu", () => {
  assert.strictEqual(evalIn(F("labels.js"), "(() => { const a = [{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}]; const r = labels(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[\"☑ রান্না\"],[{\"id\":2,\"title\":\"রান্না\",\"priority\":\"medium\",\"done\":true,\"due\":\"2026-12-02\"}]]", "`(() => { const a = [{\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}]; const r = labels(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[\\\"☑ রান্না\\\"],[{\\\"id\\\":2,\\\"title\\\":\\\"রান্না\\\",\\\"priority\\\":\\\"medium\\\",\\\"done\\\":true,\\\"due\\\":\\\"2026-12-02\\\"}]]\"");
});
test("[l16/05-labels] code-এর নিয়ম: map দিয়ে লেখো।", () => {
  assert.match(source(F("labels.js")), /\.map\s*\(/, "map দিয়ে লেখো।");
});
