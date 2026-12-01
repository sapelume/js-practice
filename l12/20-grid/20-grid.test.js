const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/20-grid] ঠিক উত্তর: n=5", () => {
  expectLines(F("grid.js"), ["1 2 3 4 5", "2 4 6 8 10", "3 6 9 12 15", "4 8 12 16 20", "5 10 15 20 25"], {"n": 5});
});
test("[l12/20-grid] ঠিক উত্তর: n=3", () => {
  expectLines(F("grid.js"), ["1 2 3", "2 4 6", "3 6 9"], {"n": 3});
});
test("[l12/20-grid] ঠিক উত্তর: n=1", () => {
  expectLines(F("grid.js"), ["1"], {"n": 1});
});
