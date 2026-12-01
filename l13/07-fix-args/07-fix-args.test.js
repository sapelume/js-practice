const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/07-fix-args] ঠিক উত্তর: ", () => {
  expectLines(F("deliveries.js"), ["নীলা, মিরপুর: 2 বক্স", "সুমি, ধানমন্ডি: 1 বক্স", "রাকিব, উত্তরা: 3 বক্স"], {});
});
