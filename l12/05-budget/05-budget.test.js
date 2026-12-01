const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/05-budget] ঠিক উত্তর: money=120, price=50", () => {
  expectLines(F("budget.js"), ["বক্স 2, বাকি টাকা 20"], {"money": 120, "price": 50});
});
test("[l12/05-budget] ঠিক উত্তর: money=150, price=50", () => {
  expectLines(F("budget.js"), ["বক্স 3, বাকি টাকা 0"], {"money": 150, "price": 50});
});
test("[l12/05-budget] ঠিক উত্তর: money=49, price=50", () => {
  expectLines(F("budget.js"), ["বক্স 0, বাকি টাকা 49"], {"money": 49, "price": 50});
});
test("[l12/05-budget] code-এর নিয়ম: while দিয়ে লেখো।", () => {
  assert.match(source(F("budget.js")), /while\s*\(/, "while দিয়ে লেখো।");
});
