const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/02-due] ঠিক উত্তর: due=150", () => {
  expectLines(F("due.js"), ["বাকি: 150 টাকা"], {"due": 150});
});
test("[l11/02-due] ঠিক উত্তর: due=0", () => {
  expectLines(F("due.js"), ["সব শোধ"], {"due": 0});
});
