const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/21-bonus] output মেলে", () => {
  expectLines(F("bonus.js"), ["মোট বক্স: 3"]);
});
test("[l10/21-bonus] code-এর নিয়ম: Number() দিয়ে বদলাও।", () => {
  assert.match(source(F("bonus.js")), /Number\(/, "Number() দিয়ে বদলাও।");
});
