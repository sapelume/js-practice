const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/08-delivery-charge] ঠিক উত্তর: km=0", () => {
  expectLines(F("charge.js"), ["ডেলিভারি চার্জ: 30 টাকা"], {"km": 0});
});
test("[l11/08-delivery-charge] ঠিক উত্তর: km=2", () => {
  expectLines(F("charge.js"), ["ডেলিভারি চার্জ: 30 টাকা"], {"km": 2});
});
test("[l11/08-delivery-charge] ঠিক উত্তর: km=2.1", () => {
  expectLines(F("charge.js"), ["ডেলিভারি চার্জ: 50 টাকা"], {"km": 2.1});
});
test("[l11/08-delivery-charge] ঠিক উত্তর: km=5", () => {
  expectLines(F("charge.js"), ["ডেলিভারি চার্জ: 50 টাকা"], {"km": 5});
});
test("[l11/08-delivery-charge] ঠিক উত্তর: km=5.5", () => {
  expectLines(F("charge.js"), ["ডেলিভারি চার্জ: 80 টাকা"], {"km": 5.5});
});
test("[l11/08-delivery-charge] ঠিক উত্তর: km=10", () => {
  expectLines(F("charge.js"), ["ডেলিভারি চার্জ: 80 টাকা"], {"km": 10});
});
test("[l11/08-delivery-charge] ঠিক উত্তর: km=11", () => {
  expectLines(F("charge.js"), ["ডেলিভারি হয় না"], {"km": 11});
});
