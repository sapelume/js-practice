const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/24-check-inputs] output মেলে", () => {
  expectLines(F("inputs.js"), ["5 false", "NaN true", "0 false"]);
});
test("[l10/24-check-inputs] code-এর নিয়ম: Number.isNaN দিয়ে যাচাই করো।", () => {
  assert.match(source(F("inputs.js")), /Number\.isNaN\(/, "Number.isNaN দিয়ে যাচাই করো।");
});
