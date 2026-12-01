const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/25-paisa] output মেলে", () => {
  expectLines(F("paisa.js"), ["মোট: 151.25 টাকা"]);
});
test("[l10/25-paisa] code-এর নিয়ম: সালাদ পয়সায় রাখো (1050)।", () => {
  assert.match(source(F("paisa.js")), /1050/, "সালাদ পয়সায় রাখো (1050)।");
});
test("[l10/25-paisa] code-এর নিয়ম: দশমিকে টাকা রেখো না; পয়সায় রাখো।", () => {
  assert.doesNotMatch(source(F("paisa.js")), /10\.5|20\.75/, "দশমিকে টাকা রেখো না; পয়সায় রাখো।");
});
