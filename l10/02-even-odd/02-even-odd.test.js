const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/02-even-odd] ভাগশেষ মেলে", () => {
  expectLines(F("even.js"), ["23 % 2 = 1", "18 % 2 = 0"]);
});
test("[l10/02-even-odd] code-এর নিয়ম: ভাগশেষ % দিয়ে হিসাব করো।", () => {
  assert.match(source(F("even.js")), /\w+\s*%\s*2/, "ভাগশেষ % দিয়ে হিসাব করো।");
});
