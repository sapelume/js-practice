const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/05-welcome] দেখায়: welcome(\"নীলা\")", () => {
  expectLogs(F("welcome.js"), "welcome(\"নীলা\")", ["স্বাগতম, নীলা!"]);
});
test("[l13/05-welcome] দেখায়: welcome(\"Rina\")", () => {
  expectLogs(F("welcome.js"), "welcome(\"Rina\")", ["স্বাগতম, Rina!"]);
});
test("[l13/05-welcome] ঠিক উত্তর: ", () => {
  expectLines(F("welcome.js"), ["স্বাগতম, সুমি!", "স্বাগতম, রাকিব!"], {});
});
