const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/07-fix-infinite] ঠিক উত্তর: money=120, price=50", () => {
  expectLines(F("forever.js"), ["বক্স 2, বাকি টাকা 20"], {"money": 120, "price": 50});
});
test("[l12/07-fix-infinite] ঠিক উত্তর: money=200, price=50", () => {
  expectLines(F("forever.js"), ["বক্স 4, বাকি টাকা 0"], {"money": 200, "price": 50});
});
