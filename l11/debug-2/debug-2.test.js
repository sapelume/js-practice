const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/debug-2] ঠিক উত্তর: dayNo=1", () => {
  expectLines(F("day.js"), ["খিচুড়ি"], {"dayNo": 1});
});
test("[l11/debug-2] ঠিক উত্তর: dayNo=2", () => {
  expectLines(F("day.js"), ["মুরগি ভাত"], {"dayNo": 2});
});
test("[l11/debug-2] ঠিক উত্তর: dayNo=3", () => {
  expectLines(F("day.js"), ["মাছ ভাত"], {"dayNo": 3});
});
test("[l11/debug-2] ঠিক উত্তর: dayNo=5", () => {
  expectLines(F("day.js"), ["ডাল ভাত"], {"dayNo": 5});
});
