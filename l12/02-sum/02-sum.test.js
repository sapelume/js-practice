const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/02-sum] ঠিক উত্তর: n=25", () => {
  expectLines(F("sum.js"), ["মোট: 325"], {"n": 25});
});
test("[l12/02-sum] ঠিক উত্তর: n=1", () => {
  expectLines(F("sum.js"), ["মোট: 1"], {"n": 1});
});
test("[l12/02-sum] ঠিক উত্তর: n=10", () => {
  expectLines(F("sum.js"), ["মোট: 55"], {"n": 10});
});
test("[l12/02-sum] code-এর নিয়ম: loop দিয়ে যোগ করো (সূত্র নয়)।", () => {
  assert.match(source(F("sum.js")), /for\s*\(/, "loop দিয়ে যোগ করো (সূত্র নয়)।");
});
