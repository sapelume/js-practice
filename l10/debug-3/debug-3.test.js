const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/debug-3] output মেলে", () => {
  expectLines(F("checks.js"), ["অর্ডার নেব: true", "সংখ্যা নয়: true", "মোট: 240", "form মিলেছে: true"]);
});
test("[l10/debug-3] code-এর নিয়ম: == থাকবে না।", () => {
  assert.doesNotMatch(source(F("checks.js")), /[^=!]==[^=]/, "== থাকবে না।");
});
