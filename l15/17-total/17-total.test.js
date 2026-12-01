const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/17-total] ফল: totalExpense({\"বাজার\": 5000, \"গ্যাস\": 1200, \"প্যাকেট\": 300})", () => {
  assert.strictEqual(evalIn(F("total.js"), "JSON.stringify(totalExpense({\"বাজার\": 5000, \"গ্যাস\": 1200, \"প্যাকেট\": 300}))").value, "6500", "`JSON.stringify(totalExpense({\"বাজার\": 5000, \"গ্যাস\": 1200, \"প্যাকেট\": 300}))` → আশা ছিল \"6500\"");
});
test("[l15/17-total] ফল: totalExpense({\"বাজার\": 800})", () => {
  assert.strictEqual(evalIn(F("total.js"), "JSON.stringify(totalExpense({\"বাজার\": 800}))").value, "800", "`JSON.stringify(totalExpense({\"বাজার\": 800}))` → আশা ছিল \"800\"");
});
test("[l15/17-total] ফল: totalExpense({})", () => {
  assert.strictEqual(evalIn(F("total.js"), "JSON.stringify(totalExpense({}))").value, "0", "`JSON.stringify(totalExpense({}))` → আশা ছিল \"0\"");
});
