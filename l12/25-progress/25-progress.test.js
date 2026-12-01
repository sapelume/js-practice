const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/25-progress] ঠিক উত্তর: done=3, total=5, width=10", () => {
  expectLines(F("progress.js"), ["[######----] 60%"], {"done": 3, "total": 5, "width": 10});
});
test("[l12/25-progress] ঠিক উত্তর: done=0, total=5, width=10", () => {
  expectLines(F("progress.js"), ["[----------] 0%"], {"done": 0, "total": 5, "width": 10});
});
test("[l12/25-progress] ঠিক উত্তর: done=5, total=5, width=10", () => {
  expectLines(F("progress.js"), ["[##########] 100%"], {"done": 5, "total": 5, "width": 10});
});
test("[l12/25-progress] ঠিক উত্তর: done=1, total=4, width=8", () => {
  expectLines(F("progress.js"), ["[##------] 25%"], {"done": 1, "total": 4, "width": 8});
});
test("[l12/25-progress] code-এর নিয়ম: এখানে repeat নয়, loop দিয়ে।", () => {
  assert.doesNotMatch(source(F("progress.js")), /\.repeat\(/, "এখানে repeat নয়, loop দিয়ে।");
});
