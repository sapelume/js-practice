const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/02-fix-not-called] ঠিক উত্তর: ", () => {
  expectLines(F("notcalled.js"), ["স্বাগতম, রিনার টিফিনে", "খোলা: সকাল 9টা – রাত 9টা"], {});
});
