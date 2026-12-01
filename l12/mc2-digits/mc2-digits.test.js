const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/mc2-digits] ঠিক উত্তর: code=\"SA-0412\"", () => {
  expectLines(F("digits.js"), ["অঙ্ক: 4", "অন্য: 3"], {"code": "SA-0412"});
});
test("[l12/mc2-digits] ঠিক উত্তর: code=\"RK2311 extra\"", () => {
  expectLines(F("digits.js"), ["অঙ্ক: 4", "অন্য: 2"], {"code": "RK2311 extra"});
});
test("[l12/mc2-digits] ঠিক উত্তর: code=\"123\"", () => {
  expectLines(F("digits.js"), ["অঙ্ক: 3", "অন্য: 0"], {"code": "123"});
});
