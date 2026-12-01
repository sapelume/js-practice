const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/debug-1] ঠিক উত্তর: ", () => {
  expectLines(F("bus.js"), ["true", "false", "10"], {});
});
