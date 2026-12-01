const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/15-fix-single] output মেলে", () => {
  expectLines(F("single.js"), ["অর্ডার নেব: true", "ছুটি: false"]);
});
