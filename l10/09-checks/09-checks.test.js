const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/09-checks] উত্তর মেলে", () => {
  expectLines(F("checks.js"), ["30-এর বেশি: true", "বাকি শূন্য: false", "ঠিক 32টা: true"]);
});
test("[l10/09-checks] code-এর নিয়ম: দুই সমান চিহ্ন (==) নয়, সবসময় ===।", () => {
  assert.doesNotMatch(source(F("checks.js")), /[^=!]==[^=]/, "দুই সমান চিহ্ন (==) নয়, সবসময় ===।");
});
