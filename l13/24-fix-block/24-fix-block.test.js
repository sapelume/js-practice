const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/24-fix-block] ঠিক উত্তর: km=5", () => {
  expectLines(F("fee.js"), ["চার্জ 50 টাকা"], {"km": 5});
});
test("[l13/24-fix-block] ঠিক উত্তর: km=2", () => {
  expectLines(F("fee.js"), ["চার্জ 30 টাকা"], {"km": 2});
});
test("[l13/24-fix-block] ঠিক উত্তর: km=3", () => {
  expectLines(F("fee.js"), ["চার্জ 30 টাকা"], {"km": 3});
});
test("[l13/24-fix-block] ঠিক উত্তর: km=8", () => {
  expectLines(F("fee.js"), ["চার্জ 80 টাকা"], {"km": 8});
});
