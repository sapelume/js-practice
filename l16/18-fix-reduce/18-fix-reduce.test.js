const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/18-fix-reduce] ফল: totalQty([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\": 1", () => {
  assert.strictEqual(evalIn(F("fixreduce.js"), "JSON.stringify(totalQty([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\": 120}, {\"customer\": \"সুমি\", \"area\": \"বনশ্রী\", \"qty\": 1, \"price\": 150}, {\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 3, \"price\": 120}, {\"customer\": \"রাকিব\", \"area\": \"মালিবাগ\", \"qty\": 1, \"price\": 200}]))").value, "7", "`JSON.stringify(totalQty([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\": 120}, {\"customer\": \"সুমি\", \"area\": \"বনশ্রী\", \"qty\": 1, \"price\": 150}, {\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 3, \"price\": 120}, {\"customer\": \"রাকিব\", \"area\": \"মালিবাগ\", \"qty\": 1, \"price\": 200}]))` → আশা ছিল \"7\"");
});
test("[l16/18-fix-reduce] ফল: totalQty([])", () => {
  assert.strictEqual(evalIn(F("fixreduce.js"), "JSON.stringify(totalQty([]))").value, "0", "`JSON.stringify(totalQty([]))` → আশা ছিল \"0\"");
});
