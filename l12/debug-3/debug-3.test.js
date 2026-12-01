const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/debug-3] ঠিক উত্তর: days=10", () => {
  expectLines(F("report.js"), ["দিন 1: #", "দিন 2: ##", "দিন 3: ###", "দিন 4: ####", "দিন 5: #####", "দিন 6: ######", "দিন 8: ########", "দিন 9: #########", "দিন 10: ##########"], {"days": 10});
});
test("[l12/debug-3] ঠিক উত্তর: days=3", () => {
  expectLines(F("report.js"), ["দিন 1: #", "দিন 2: ##", "দিন 3: ###"], {"days": 3});
});
