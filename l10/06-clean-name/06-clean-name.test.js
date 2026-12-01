const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/06-clean-name] নাম পরিষ্কার", () => {
  expectLines(F("clean.js"), ["KARIM BHAI", "অক্ষর: 10"]);
});
test("[l10/06-clean-name] code-এর নিয়ম: .trim() দিয়ে space কাটো।", () => {
  assert.match(source(F("clean.js")), /\.trim\(\)/, ".trim() দিয়ে space কাটো।");
});
