const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/14-helper] উত্তর মেলে", () => {
  expectLines(F("helper.js"), ["সোমবার সাহায্যকারী লাগবে: true", "মঙ্গলবার সাহায্যকারী লাগবে: false"]);
});
test("[l10/14-helper] code-এর নিয়ম: && দিয়ে দুই শর্ত জোড়ো।", () => {
  assert.match(source(F("helper.js")), /&&/, "&& দিয়ে দুই শর্ত জোড়ো।");
});
