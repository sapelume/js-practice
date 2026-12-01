const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/32-discount-bill] output মেলে", () => {
  expectLines(F("discount.js"), ["বিল: 354.00 টাকা"]);
});
test("[l10/32-discount-bill] code-এর নিয়ম: 354 হাতে লিখো না।", () => {
  assert.doesNotMatch(source(F("discount.js")), /354/, "354 হাতে লিখো না।");
});
