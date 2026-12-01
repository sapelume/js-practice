const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/01-labels] ঠিক উত্তর: n=3", () => {
  expectLines(F("labels.js"), ["অর্ডার 1", "অর্ডার 2", "অর্ডার 3"], {"n": 3});
});
test("[l12/01-labels] ঠিক উত্তর: n=1", () => {
  expectLines(F("labels.js"), ["অর্ডার 1"], {"n": 1});
});
test("[l12/01-labels] ঠিক উত্তর: n=6", () => {
  expectLines(F("labels.js"), ["অর্ডার 1", "অর্ডার 2", "অর্ডার 3", "অর্ডার 4", "অর্ডার 5", "অর্ডার 6"], {"n": 6});
});
test("[l12/01-labels] code-এর নিয়ম: for loop দিয়ে লেখো।", () => {
  assert.match(source(F("labels.js")), /for\s*\(/, "for loop দিয়ে লেখো।");
});
