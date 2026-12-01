const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/21-bad-orders] ফল: নমুনার badOrders", () => {
  assert.strictEqual(evalIn(F("orders.js"), "JSON.stringify(badOrders(orders))").value, "[3,5]", "`JSON.stringify(badOrders(orders))` → আশা ছিল \"[3,5]\"");
});
test("[l18/21-bad-orders] ফল: badOrders([{ id: 9, price: 3, qty: 3, total: 9 }])", () => {
  assert.strictEqual(evalIn(F("orders.js"), "JSON.stringify(badOrders([{ id: 9, price: 3, qty: 3, total: 9 }]))").value, "[]", "`JSON.stringify(badOrders([{ id: 9, price: 3, qty: 3, total: 9 }]))` → আশা ছিল \"[]\"");
});
test("[l18/21-bad-orders] ফল: badOrders([])", () => {
  assert.strictEqual(evalIn(F("orders.js"), "JSON.stringify(badOrders([]))").value, "[]", "`JSON.stringify(badOrders([]))` → আশা ছিল \"[]\"");
});
