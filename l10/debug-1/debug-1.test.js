const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/debug-1] output মেলে", () => {
  expectLines(F("order.js"), ["মোট বক্স: 3", "5টার কম: true", "form-এর লেখা আর সংখ্যা এক ধরন: false"]);
});
