const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/08-rectangle] দেখায়: box(4, 2, \"#\")", () => {
  expectLogs(F("rect.js"), "box(4, 2, \"#\")", ["####", "####"]);
});
test("[l13/08-rectangle] দেখায়: box(1, 3, \"*\")", () => {
  expectLogs(F("rect.js"), "box(1, 3, \"*\")", ["*", "*", "*"]);
});
test("[l13/08-rectangle] দেখায়: box(5, 1, \"=\")", () => {
  expectLogs(F("rect.js"), "box(5, 1, \"=\")", ["====="]);
});
test("[l13/08-rectangle] code-এর নিয়ম: এখানে repeat নয়; loop দিয়ে।", () => {
  assert.doesNotMatch(source(F("rect.js")), /\.repeat\(/, "এখানে repeat নয়; loop দিয়ে।");
});
