const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/10-lottery] ঠিক উত্তর: limit=30, divisor=7", () => {
  expectLines(F("lottery.js"), ["লটারির বক্স 7"], {"limit": 30, "divisor": 7});
});
test("[l12/10-lottery] ঠিক উত্তর: limit=5, divisor=7", () => {
  expectLines(F("lottery.js"), ["কেউ নেই"], {"limit": 5, "divisor": 7});
});
test("[l12/10-lottery] ঠিক উত্তর: limit=20, divisor=4", () => {
  expectLines(F("lottery.js"), ["লটারির বক্স 4"], {"limit": 20, "divisor": 4});
});
