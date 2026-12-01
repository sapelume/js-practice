const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/debug-1] ঠিক উত্তর: perDay=22", () => {
  expectLines(F("weekly.js"), ["মোট: 154"], {"perDay": 22});
});
test("[l12/debug-1] ঠিক উত্তর: perDay=10", () => {
  expectLines(F("weekly.js"), ["মোট: 70"], {"perDay": 10});
});
