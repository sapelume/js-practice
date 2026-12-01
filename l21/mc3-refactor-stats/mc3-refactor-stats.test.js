const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/mc3-refactor-stats] ফল: stats([{\"done\": true}, {\"done\": false}, {\"done\": true}])", () => {
  expectCall(F("stats.js"), "stats", [[{"done": true}, {"done": false}, {"done": true}]], "মোট 3, শেষ 2, বাকি 1 (67%)");
});
test("[l21/mc3-refactor-stats] ফল: stats([])", () => {
  expectCall(F("stats.js"), "stats", [[]], "মোট 0, শেষ 0, বাকি 0 (0%)");
});
test("[l21/mc3-refactor-stats] ফল: stats([{\"done\": false}])", () => {
  expectCall(F("stats.js"), "stats", [[{"done": false}]], "মোট 1, শেষ 0, বাকি 1 (0%)");
});
test("[l21/mc3-refactor-stats] code-এর নিয়ম: `==` নয়।", () => {
  assert.doesNotMatch(source(F("stats.js")), /[^=!]==[^=]/, "`==` নয়।");
});
test("[l21/mc3-refactor-stats] code-এর নিয়ম: loop নয়, filter।", () => {
  assert.doesNotMatch(source(F("stats.js")), /\bfor\s*\(/, "loop নয়, filter।");
});
