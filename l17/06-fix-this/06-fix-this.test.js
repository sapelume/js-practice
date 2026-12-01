const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/06-fix-this] ঠিক উত্তর: ", () => {
  expectLines(F("counter.js"), ["দর্শক: 2"], {});
});
test("[l17/06-fix-this] code-এর নিয়ম: report arrow দিয়ে নয়, সাধারণ method হি", () => {
  assert.doesNotMatch(source(F("counter.js")), /report\s*=\s*\(/, "report arrow দিয়ে নয়, সাধারণ method হিসেবে লেখো।");
});
