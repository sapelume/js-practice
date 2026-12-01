const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/28-deep] ঠিক উত্তর: ", () => {
  expectLines(F("deep.js"), ["order: নীলা", "draft: সুমি"], {});
});
