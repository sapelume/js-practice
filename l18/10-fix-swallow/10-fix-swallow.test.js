const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/10-fix-swallow] ঠিক উত্তর: ", () => {
  expectLines(F("sales.js"), ["আজকের বিক্রি: 85 টাকা"], {});
});
test("[l18/10-fix-swallow] code-এর নিয়ম: খালি catch থাকবে না।", () => {
  assert.doesNotMatch(source(F("sales.js")), /catch\s*(\(\s*\w*\s*\))?\s*\{\s*\}/, "খালি catch থাকবে না।");
});
