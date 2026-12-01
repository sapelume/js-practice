const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/debug-2] output মেলে", () => {
  expectLines(F("cash.js"), ["আজকের ক্যাশ: 381.25 টাকা", "ব্যাগ: 3"]);
});
test("[l10/debug-2] code-এর নিয়ম: টাকা পয়সায় রাখো (দশমিক নয়)।", () => {
  assert.doesNotMatch(source(F("cash.js")), /10\.5|20\.75/, "টাকা পয়সায় রাখো (দশমিক নয়)।");
});
