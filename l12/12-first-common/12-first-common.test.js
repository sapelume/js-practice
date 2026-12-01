const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/12-first-common] ঠিক উত্তর: a=4, b=6, limit=50", () => {
  expectLines(F("common.js"), ["পাওয়া গেছে: 12"], {"a": 4, "b": 6, "limit": 50});
});
test("[l12/12-first-common] ঠিক উত্তর: a=7, b=11, limit=50", () => {
  expectLines(F("common.js"), ["কেউ নেই"], {"a": 7, "b": 11, "limit": 50});
});
test("[l12/12-first-common] ঠিক উত্তর: a=3, b=5, limit=100", () => {
  expectLines(F("common.js"), ["পাওয়া গেছে: 15"], {"a": 3, "b": 5, "limit": 100});
});
