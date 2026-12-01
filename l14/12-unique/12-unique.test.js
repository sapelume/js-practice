const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/12-unique] ফল: uniqueOrders([\"নীলা\", \"সুমি\", \"নীলা\", \"রাকিব\", \"সুমি\"])", () => {
  assert.strictEqual(evalIn(F("unique.js"), "JSON.stringify(uniqueOrders([\"নীলা\", \"সুমি\", \"নীলা\", \"রাকিব\", \"সুমি\"]))").value, "[\"নীলা\",\"সুমি\",\"রাকিব\"]", "`JSON.stringify(uniqueOrders([\"নীলা\", \"সুমি\", \"নীলা\", \"রাকিব\", \"সুমি\"]))` → আশা ছিল \"[\\\"নীলা\\\",\\\"সুমি\\\",\\\"রাকিব\\\"]\"");
});
test("[l14/12-unique] ফল: uniqueOrders([])", () => {
  assert.strictEqual(evalIn(F("unique.js"), "JSON.stringify(uniqueOrders([]))").value, "[]", "`JSON.stringify(uniqueOrders([]))` → আশা ছিল \"[]\"");
});
test("[l14/12-unique] ফল: uniqueOrders([\"ক\", \"ক\"])", () => {
  assert.strictEqual(evalIn(F("unique.js"), "JSON.stringify(uniqueOrders([\"ক\", \"ক\"]))").value, "[\"ক\"]", "`JSON.stringify(uniqueOrders([\"ক\", \"ক\"]))` → আশা ছিল \"[\\\"ক\\\"]\"");
});
test("[l14/12-unique] ফল: (() => { const a = ['ক', 'ক']; uniqueOrders(a); return a.length; })()", () => {
  assert.strictEqual(evalIn(F("unique.js"), "(() => { const a = ['ক', 'ক']; uniqueOrders(a); return a.length; })()").value, 2, "`(() => { const a = ['ক', 'ক']; uniqueOrders(a); return a.length; })()` → আশা ছিল 2");
});
