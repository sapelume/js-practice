const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/14-table] ঠিক উত্তর: n=5", () => {
  expectLines(F("table.js"), ["5 × 1 = 5", "5 × 2 = 10", "5 × 3 = 15", "5 × 4 = 20", "5 × 5 = 25", "5 × 6 = 30", "5 × 7 = 35", "5 × 8 = 40", "5 × 9 = 45", "5 × 10 = 50"], {"n": 5});
});
test("[l12/14-table] ঠিক উত্তর: n=7", () => {
  expectLines(F("table.js"), ["7 × 1 = 7", "7 × 2 = 14", "7 × 3 = 21", "7 × 4 = 28", "7 × 5 = 35", "7 × 6 = 42", "7 × 7 = 49", "7 × 8 = 56", "7 × 9 = 63", "7 × 10 = 70"], {"n": 7});
});
