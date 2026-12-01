const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/14-fix-refactor] ফল: parseQty(\"3\")", () => {
  expectCall(F("price.js"), "parseQty", ["3"], 3);
});
test("[l21/14-fix-refactor] ফল: parseQty(\"1\")", () => {
  expectCall(F("price.js"), "parseQty", ["1"], 1);
});
test("[l21/14-fix-refactor] ফল: parseQty(\"0\")", () => {
  expectCall(F("price.js"), "parseQty", ["0"], null);
});
test("[l21/14-fix-refactor] ফল: parseQty(\"2.5\")", () => {
  expectCall(F("price.js"), "parseQty", ["2.5"], null);
});
test("[l21/14-fix-refactor] ফল: parseQty(\"abc\")", () => {
  expectCall(F("price.js"), "parseQty", ["abc"], null);
});
test("[l21/14-fix-refactor] ফল: linePrice(80, \"2\")", () => {
  expectCall(F("price.js"), "linePrice", [80, "2"], "2 × 80 = 160 টাকা");
});
test("[l21/14-fix-refactor] ফল: linePrice(120, \"1\")", () => {
  expectCall(F("price.js"), "linePrice", [120, "1"], "1 × 120 = 120 টাকা");
});
test("[l21/14-fix-refactor] ফল: linePrice(50, \"0\")", () => {
  expectCall(F("price.js"), "linePrice", [50, "0"], "ভুল পরিমাণ");
});
