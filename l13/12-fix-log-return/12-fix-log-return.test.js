const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/12-fix-log-return] ফল: logPrice(3, 120)", () => {
  expectCall(F("total.js"), "logPrice", [3, 120], 360, { mustNotLog: true });
});
test("[l13/12-fix-log-return] ফল: logPrice(2, 150)", () => {
  expectCall(F("total.js"), "logPrice", [2, 150], 300, { mustNotLog: true });
});
test("[l13/12-fix-log-return] ঠিক উত্তর: ", () => {
  expectLines(F("total.js"), ["মোট 660 টাকা"], {});
});
