const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/17-sales] ফল: totalSales([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\":", () => {
  assert.strictEqual(evalIn(F("sales.js"), "JSON.stringify(totalSales([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\": 120}, {\"customer\": \"সুমি\", \"area\": \"বনশ্রী\", \"qty\": 1, \"price\": 150}, {\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 3, \"price\": 120}, {\"customer\": \"রাকিব\", \"area\": \"মালিবাগ\", \"qty\": 1, \"price\": 200}]))").value, "950", "`JSON.stringify(totalSales([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\": 120}, {\"customer\": \"সুমি\", \"area\": \"বনশ্রী\", \"qty\": 1, \"price\": 150}, {\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 3, \"price\": 120}, {\"customer\": \"রাকিব\", \"area\": \"মালিবাগ\", \"qty\": 1, \"price\": 200}]))` → আশা ছিল \"950\"");
});
test("[l16/17-sales] ফল: totalSales([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\":", () => {
  assert.strictEqual(evalIn(F("sales.js"), "JSON.stringify(totalSales([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\": 120}]))").value, "240", "`JSON.stringify(totalSales([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\": 120}]))` → আশা ছিল \"240\"");
});
test("[l16/17-sales] ফল: totalSales([])", () => {
  assert.strictEqual(evalIn(F("sales.js"), "JSON.stringify(totalSales([]))").value, "0", "`JSON.stringify(totalSales([]))` → আশা ছিল \"0\"");
});
test("[l16/17-sales] code-এর নিয়ম: reduce দিয়ে লেখো।", () => {
  assert.match(source(F("sales.js")), /\.reduce\s*\(/, "reduce দিয়ে লেখো।");
});
