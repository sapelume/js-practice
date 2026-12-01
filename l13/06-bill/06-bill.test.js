const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/06-bill] দেখায়: boxBill(3, 120)", () => {
  expectLogs(F("bill.js"), "boxBill(3, 120)", ["3 বক্স × 120 = 360 টাকা"]);
});
test("[l13/06-bill] দেখায়: boxBill(5, 150)", () => {
  expectLogs(F("bill.js"), "boxBill(5, 150)", ["5 বক্স × 150 = 750 টাকা"]);
});
test("[l13/06-bill] দেখায়: boxBill(1, 99)", () => {
  expectLogs(F("bill.js"), "boxBill(1, 99)", ["1 বক্স × 99 = 99 টাকা"]);
});
