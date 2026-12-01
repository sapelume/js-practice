const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/debug-2] ঠিক উত্তর: money=1000, daily=300", () => {
  expectLines(F("spend.js"), ["3 দিন চলবে, বাকি 100 টাকা"], {"money": 1000, "daily": 300});
});
test("[l12/debug-2] ঠিক উত্তর: money=600, daily=300", () => {
  expectLines(F("spend.js"), ["2 দিন চলবে, বাকি 0 টাকা"], {"money": 600, "daily": 300});
});
