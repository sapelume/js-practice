const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/mc3-pyramid] ঠিক উত্তর: rows=3", () => {
  expectLines(F("pyramid.js"), ["  *", " ***", "*****"], {"rows": 3});
});
test("[l12/mc3-pyramid] ঠিক উত্তর: rows=1", () => {
  expectLines(F("pyramid.js"), ["*"], {"rows": 1});
});
test("[l12/mc3-pyramid] ঠিক উত্তর: rows=5", () => {
  expectLines(F("pyramid.js"), ["    *", "   ***", "  *****", " *******", "*********"], {"rows": 5});
});
