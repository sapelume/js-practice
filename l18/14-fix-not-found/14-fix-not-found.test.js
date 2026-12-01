const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/14-fix-not-found] ঠিক উত্তর: ", () => {
  expectLines(F("find.js"), ["রান্না", "NotFoundError: id 7, এমন task নেই (id 7)"], {});
});
