const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/debug-2] ফল: restockLine({\"চাল\": 20, \"ডাল\": 3, \"তেল\": 1})", () => {
  expectCall(F("stock.js"), "restockLine", [{"চাল": 20, "ডাল": 3, "তেল": 1}], "কিনতে হবে: ডাল, তেল");
});
test("[l21/debug-2] ফল: restockLine({\"চাল\": 20})", () => {
  expectCall(F("stock.js"), "restockLine", [{"চাল": 20}], "সব ঠিক আছে");
});
test("[l21/debug-2] ফল: lowItems({\"চাল\": 20, \"ডাল\": 3, \"লবণ\": 5, \"তেল\": 1})", () => {
  assert.strictEqual(evalIn(F("stock.js"), "JSON.stringify(lowItems({\"চাল\": 20, \"ডাল\": 3, \"লবণ\": 5, \"তেল\": 1}))").value, "[\"ডাল\",\"তেল\"]", "`JSON.stringify(lowItems({\"চাল\": 20, \"ডাল\": 3, \"লবণ\": 5, \"তেল\": 1}))` → আশা ছিল \"[\\\"ডাল\\\",\\\"তেল\\\"]\"");
});
