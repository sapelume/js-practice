const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/33-areas] ফল: uniqueAreas([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\"", () => {
  assert.strictEqual(evalIn(F("areas.js"), "JSON.stringify(uniqueAreas([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\": 120}, {\"customer\": \"সুমি\", \"area\": \"বনশ্রী\", \"qty\": 1, \"price\": 150}, {\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 3, \"price\": 120}, {\"customer\": \"রাকিব\", \"area\": \"মালিবাগ\", \"qty\": 1, \"price\": 200}]))").value, "[\"রামপুরা\",\"বনশ্রী\",\"মালিবাগ\"]", "`JSON.stringify(uniqueAreas([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\": 120}, {\"customer\": \"সুমি\", \"area\": \"বনশ্রী\", \"qty\": 1, \"price\": 150}, {\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 3, \"price\": 120}, {\"customer\": \"রাকিব\", \"area\": \"মালিবাগ\", \"qty\": 1, \"price\": 200}]))` → আশা ছিল \"[\\\"রামপুরা\\\",\\\"বনশ্রী\\\",\\\"মালিবাগ\\\"]\"");
});
test("[l16/33-areas] ফল: uniqueAreas([])", () => {
  assert.strictEqual(evalIn(F("areas.js"), "JSON.stringify(uniqueAreas([]))").value, "[]", "`JSON.stringify(uniqueAreas([]))` → আশা ছিল \"[]\"");
});
test("[l16/33-areas] code-এর নিয়ম: Set দিয়ে লেখো।", () => {
  assert.match(source(F("areas.js")), /new Set/, "Set দিয়ে লেখো।");
});
