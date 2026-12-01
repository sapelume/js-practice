const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/26-fix-off-by-one] ঠিক উত্তর: n=3", () => {
  expectLines(F("offbyone.js"), ["অর্ডার 1", "অর্ডার 2", "অর্ডার 3"], {"n": 3});
});
test("[l12/26-fix-off-by-one] ঠিক উত্তর: n=1", () => {
  expectLines(F("offbyone.js"), ["অর্ডার 1"], {"n": 1});
});
test("[l12/26-fix-off-by-one] ঠিক উত্তর: n=25", () => {
  expectLines(F("offbyone.js"), ["অর্ডার 1", "অর্ডার 2", "অর্ডার 3", "অর্ডার 4", "অর্ডার 5", "অর্ডার 6", "অর্ডার 7", "অর্ডার 8", "অর্ডার 9", "অর্ডার 10", "অর্ডার 11", "অর্ডার 12", "অর্ডার 13", "অর্ডার 14", "অর্ডার 15", "অর্ডার 16", "অর্ডার 17", "অর্ডার 18", "অর্ডার 19", "অর্ডার 20", "অর্ডার 21", "অর্ডার 22", "অর্ডার 23", "অর্ডার 24", "অর্ডার 25"], {"n": 25});
});
