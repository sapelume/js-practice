const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/19-fix-triangle] ঠিক উত্তর: rows=4", () => {
  expectLines(F("broken-tri.js"), ["*", "**", "***", "****"], {"rows": 4});
});
test("[l12/19-fix-triangle] ঠিক উত্তর: rows=2", () => {
  expectLines(F("broken-tri.js"), ["*", "**"], {"rows": 2});
});
