const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/12-form-match] output মেলে", () => {
  expectLines(F("match.js"), ["মিলেছে: true"]);
});
test("[l10/12-form-match] code-এর নিয়ম: === দিয়ে তুলনা করো।", () => {
  assert.match(source(F("match.js")), /===/, "=== দিয়ে তুলনা করো।");
});
test("[l10/12-form-match] code-এর নিয়ম: == নয়।", () => {
  assert.doesNotMatch(source(F("match.js")), /[^=!]==[^=]/, "== নয়।");
});
