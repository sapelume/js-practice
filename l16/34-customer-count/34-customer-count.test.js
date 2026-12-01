const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/34-customer-count] ফল: orderCounts([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\"", () => {
  assert.strictEqual(evalIn(F("customers.js"), "JSON.stringify(orderCounts([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\": 120}, {\"customer\": \"সুমি\", \"area\": \"বনশ্রী\", \"qty\": 1, \"price\": 150}, {\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 3, \"price\": 120}, {\"customer\": \"রাকিব\", \"area\": \"মালিবাগ\", \"qty\": 1, \"price\": 200}]))").value, "[[\"নীলা\",2],[\"সুমি\",1],[\"রাকিব\",1]]", "`JSON.stringify(orderCounts([{\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 2, \"price\": 120}, {\"customer\": \"সুমি\", \"area\": \"বনশ্রী\", \"qty\": 1, \"price\": 150}, {\"customer\": \"নীলা\", \"area\": \"রামপুরা\", \"qty\": 3, \"price\": 120}, {\"customer\": \"রাকিব\", \"area\": \"মালিবাগ\", \"qty\": 1, \"price\": 200}]))` → আশা ছিল \"[[\\\"নীলা\\\",2],[\\\"সুমি\\\",1],[\\\"রাকিব\\\",1]]\"");
});
test("[l16/34-customer-count] ফল: orderCounts([])", () => {
  assert.strictEqual(evalIn(F("customers.js"), "JSON.stringify(orderCounts([]))").value, "[]", "`JSON.stringify(orderCounts([]))` → আশা ছিল \"[]\"");
});
test("[l16/34-customer-count] code-এর নিয়ম: Map দিয়ে লেখো।", () => {
  assert.match(source(F("customers.js")), /new Map/, "Map দিয়ে লেখো।");
});
