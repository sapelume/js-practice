const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/08-customer] ফল: customerName({\"customer\": {\"name\": \"নীলা\"}})", () => {
  assert.strictEqual(evalIn(F("customer.js"), "JSON.stringify(customerName({\"customer\": {\"name\": \"নীলা\"}}))").value, "\"নীলা\"", "`JSON.stringify(customerName({\"customer\": {\"name\": \"নীলা\"}}))` → আশা ছিল \"\\\"নীলা\\\"\"");
});
test("[l15/08-customer] ফল: customerName({\"title\": \"অর্ডার\"})", () => {
  assert.strictEqual(evalIn(F("customer.js"), "JSON.stringify(customerName({\"title\": \"অর্ডার\"}))").value, "\"অজানা customer\"", "`JSON.stringify(customerName({\"title\": \"অর্ডার\"}))` → আশা ছিল \"\\\"অজানা customer\\\"\"");
});
test("[l15/08-customer] ফল: customerName({\"customer\": {}})", () => {
  assert.strictEqual(evalIn(F("customer.js"), "JSON.stringify(customerName({\"customer\": {}}))").value, "\"অজানা customer\"", "`JSON.stringify(customerName({\"customer\": {}}))` → আশা ছিল \"\\\"অজানা customer\\\"\"");
});
