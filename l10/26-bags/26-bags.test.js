const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/26-bags] output মেলে", () => {
  expectLines(F("bags.js"), ["11 বক্স: 3 ব্যাগ", "23 বক্স: 6 ব্যাগ"]);
});
test("[l10/26-bags] code-এর নিয়ম: কোনো বক্স বাদ যাবে না: Math.ceil।", () => {
  assert.match(source(F("bags.js")), /Math\.ceil/, "কোনো বক্স বাদ যাবে না: Math.ceil।");
});
