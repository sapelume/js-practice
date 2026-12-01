const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/08-order-code] output মেলে", () => {
  expectLines(F("code.js"), ["customer code: SA", "order no: 0412"]);
});
test("[l10/08-order-code] code-এর নিয়ম: slice দিয়ে কাটো।", () => {
  assert.match(source(F("code.js")), /\.slice\(/, "slice দিয়ে কাটো।");
});
test("[l10/08-order-code] code-এর নিয়ম: console.log-এ SA বা 0412 হাতে লিখো না।", () => {
  assert.doesNotMatch(source(F("code.js")), /console\.log\([^)]*"(SA|0412)"/, "console.log-এ SA বা 0412 হাতে লিখো না।");
});
