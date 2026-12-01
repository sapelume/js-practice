const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/11-fix-while-continue] ঠিক উত্তর: ", () => {
  expectLines(F("skipwhile.js"), ["0", "1", "3", "4"], {});
});
test("[l12/11-fix-while-continue] code-এর নিয়ম: while-ই রাখো।", () => {
  assert.match(source(F("skipwhile.js")), /while\s*\(/, "while-ই রাখো।");
});
