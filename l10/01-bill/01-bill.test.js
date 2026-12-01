const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/01-bill] বিল মেলে", () => {
  expectLines(F("bill.js"), ["করিম ভাইয়ের বিল: 360 টাকা"]);
});
test("[l10/01-bill] code-এর নিয়ম: 360 হাতে লিখো না; * দিয়ে গুণ করো।", () => {
  assert.match(source(F("bill.js")), /\*/, "360 হাতে লিখো না; * দিয়ে গুণ করো।");
});
