const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/06-grade] ঠিক উত্তর: score=80", () => {
  expectLines(F("grade.js"), ["A+"], {"score": 80});
});
test("[l11/06-grade] ঠিক উত্তর: score=79", () => {
  expectLines(F("grade.js"), ["A"], {"score": 79});
});
test("[l11/06-grade] ঠিক উত্তর: score=70", () => {
  expectLines(F("grade.js"), ["A"], {"score": 70});
});
test("[l11/06-grade] ঠিক উত্তর: score=69", () => {
  expectLines(F("grade.js"), ["A-"], {"score": 69});
});
test("[l11/06-grade] ঠিক উত্তর: score=60", () => {
  expectLines(F("grade.js"), ["A-"], {"score": 60});
});
test("[l11/06-grade] ঠিক উত্তর: score=50", () => {
  expectLines(F("grade.js"), ["B"], {"score": 50});
});
test("[l11/06-grade] ঠিক উত্তর: score=49", () => {
  expectLines(F("grade.js"), ["F"], {"score": 49});
});
