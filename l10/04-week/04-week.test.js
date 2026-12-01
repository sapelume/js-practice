const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/04-week] output মেলে", () => {
  expectLines(F("week.js"), ["সপ্তাহে বক্স: 132", "সপ্তাহে টাকা: 15840"]);
});
test("[l10/04-week] code-এর নিয়ম: 132 বা 15840 হাতে লিখো না; হিসাব করো।", () => {
  assert.doesNotMatch(source(F("week.js")), /132|15840/, "132 বা 15840 হাতে লিখো না; হিসাব করো।");
});
