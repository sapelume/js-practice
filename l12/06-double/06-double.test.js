const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/06-double] ঠিক উত্তর: start=1, limit=50", () => {
  expectLines(F("double.js"), ["ফল: 64", "ধাপ: 6"], {"start": 1, "limit": 50});
});
test("[l12/06-double] ঠিক উত্তর: start=3, limit=10", () => {
  expectLines(F("double.js"), ["ফল: 12", "ধাপ: 2"], {"start": 3, "limit": 10});
});
test("[l12/06-double] ঠিক উত্তর: start=100, limit=50", () => {
  expectLines(F("double.js"), ["ফল: 100", "ধাপ: 0"], {"start": 100, "limit": 50});
});
