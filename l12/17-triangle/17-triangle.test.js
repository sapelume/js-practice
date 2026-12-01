const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/17-triangle] ঠিক উত্তর: rows=4", () => {
  expectLines(F("triangle.js"), ["*", "**", "***", "****"], {"rows": 4});
});
test("[l12/17-triangle] ঠিক উত্তর: rows=1", () => {
  expectLines(F("triangle.js"), ["*"], {"rows": 1});
});
test("[l12/17-triangle] ঠিক উত্তর: rows=6", () => {
  expectLines(F("triangle.js"), ["*", "**", "***", "****", "*****", "******"], {"rows": 6});
});
test("[l12/17-triangle] code-এর নিয়ম: এখানে repeat নয়; nested loop দিয়ে।", () => {
  assert.doesNotMatch(source(F("triangle.js")), /\.repeat\(/, "এখানে repeat নয়; nested loop দিয়ে।");
});
