const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/debug-3] ফল: summarize([{\"id\": 1, \"amount\": 300}, {\"id\": 2, \"amount\": 500}, {\"id\": ", () => {
  assert.strictEqual(evalIn(F("summary.js"), "JSON.stringify(summarize([{\"id\": 1, \"amount\": 300}, {\"id\": 2, \"amount\": 500}, {\"id\": 3, \"amount\": 100}]))").value, "{\"count\":3,\"total\":900,\"average\":300,\"biggest\":2}", "`JSON.stringify(summarize([{\"id\": 1, \"amount\": 300}, {\"id\": 2, \"amount\": 500}, {\"id\": 3, \"amount\": 100}]))` → আশা ছিল \"{\\\"count\\\":3,\\\"total\\\":900,\\\"average\\\":300,\\\"biggest\\\":2}\"");
});
test("[l21/debug-3] ফল: summarize([])", () => {
  assert.strictEqual(evalIn(F("summary.js"), "JSON.stringify(summarize([]))").value, "{\"count\":0,\"total\":0,\"average\":0,\"biggest\":null}", "`JSON.stringify(summarize([]))` → আশা ছিল \"{\\\"count\\\":0,\\\"total\\\":0,\\\"average\\\":0,\\\"biggest\\\":null}\"");
});
test("[l21/debug-3] ফল: summarize([{\"id\": 1, \"amount\": \"500\"}, {\"id\": 2, \"amount\": -20}, {\"id\"", () => {
  assert.strictEqual(evalIn(F("summary.js"), "JSON.stringify(summarize([{\"id\": 1, \"amount\": \"500\"}, {\"id\": 2, \"amount\": -20}, {\"id\": 3, \"amount\": 90}]))").value, "{\"count\":1,\"total\":90,\"average\":90,\"biggest\":3}", "`JSON.stringify(summarize([{\"id\": 1, \"amount\": \"500\"}, {\"id\": 2, \"amount\": -20}, {\"id\": 3, \"amount\": 90}]))` → আশা ছিল \"{\\\"count\\\":1,\\\"total\\\":90,\\\"average\\\":90,\\\"biggest\\\":3}\"");
});
test("[l21/debug-3] ফল: summarize-এর পরে আসল তালিকার ক্রম", () => {
  assert.strictEqual(evalIn(F("summary.js"), "JSON.stringify((() => { const list = [{ id: 1, amount: 10 }, { id: 2, amount: 30 }]; summarize(list); return list.map((o) => o.id); })())").value, "[1,2]", "`JSON.stringify((() => { const list = [{ id: 1, amount: 10 }, { id: 2, amount: 30 }]; summarize(list); return list.map((o) => o.id); })())` → আশা ছিল \"[1,2]\"");
});
