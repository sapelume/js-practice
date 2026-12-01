const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/16-sum7not5] ঠিক উত্তর: limit=100", () => {
  expectLines(F("sum7.js"), ["যোগফল: 630"], {"limit": 100});
});
test("[l12/16-sum7not5] ঠিক উত্তর: limit=50", () => {
  expectLines(F("sum7.js"), ["যোগফল: 161"], {"limit": 50});
});
test("[l12/16-sum7not5] ঠিক উত্তর: limit=6", () => {
  expectLines(F("sum7.js"), ["যোগফল: 0"], {"limit": 6});
});
