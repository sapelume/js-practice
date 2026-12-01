const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/10-fix-equality] output মেলে", () => {
  expectLines(F("equal.js"), ["বাকি শূন্য: true", "form-এর লেখা আর সংখ্যা এক ধরন: false"]);
});
test("[l10/10-fix-equality] code-এর নিয়ম: == থাকবে না।", () => {
  assert.doesNotMatch(source(F("equal.js")), /[^=!]==[^=]/, "== থাকবে না।");
});
