const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/18-schedule] ঠিক উত্তর: days=3, slots=2", () => {
  expectLines(F("schedule.js"), ["দিন 1, সময় 1", "দিন 1, সময় 2", "দিন 2, সময় 1", "দিন 2, সময় 2", "দিন 3, সময় 1", "দিন 3, সময় 2"], {"days": 3, "slots": 2});
});
test("[l12/18-schedule] ঠিক উত্তর: days=1, slots=3", () => {
  expectLines(F("schedule.js"), ["দিন 1, সময় 1", "দিন 1, সময় 2", "দিন 1, সময় 3"], {"days": 1, "slots": 3});
});
