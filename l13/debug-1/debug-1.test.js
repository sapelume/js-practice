const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/debug-1] ফল: boxPrice(3, 120)", () => {
  expectCall(F("receipt.js"), "boxPrice", [3, 120], 360, { mustNotLog: true });
});
test("[l13/debug-1] ঠিক উত্তর: ", () => {
  expectLines(F("receipt.js"), ["3 বক্স × 120 = 360 টাকা", "2 বক্স × 150 = 300 টাকা", "মোট 660 টাকা"], {});
});
