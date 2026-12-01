const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/04-countdown] ঠিক উত্তর: n=3", () => {
  expectLines(F("countdown.js"), ["3", "2", "1", "রওনা!"], {"n": 3});
});
test("[l12/04-countdown] ঠিক উত্তর: n=1", () => {
  expectLines(F("countdown.js"), ["1", "রওনা!"], {"n": 1});
});
test("[l12/04-countdown] ঠিক উত্তর: n=10", () => {
  expectLines(F("countdown.js"), ["10", "9", "8", "7", "6", "5", "4", "3", "2", "1", "রওনা!"], {"n": 10});
});
