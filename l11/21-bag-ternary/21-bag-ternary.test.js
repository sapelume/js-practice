const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/21-bag-ternary] ঠিক উত্তর: boxes=3", () => {
  expectLines(F("bagt.js"), ["বড় ব্যাগ"], {"boxes": 3});
});
test("[l11/21-bag-ternary] ঠিক উত্তর: boxes=2", () => {
  expectLines(F("bagt.js"), ["ছোট ব্যাগ"], {"boxes": 2});
});
test("[l11/21-bag-ternary] code-এর নিয়ম: ternary (? :) দিয়ে লেখো।", () => {
  assert.match(source(F("bagt.js")), /\?[^?.][^:]*:/, "ternary (? :) দিয়ে লেখো।");
});
test("[l11/21-bag-ternary] code-এর নিয়ম: এখানে if নয়।", () => {
  assert.doesNotMatch(source(F("bagt.js")), /\bif\s*\(/, "এখানে if নয়।");
});
