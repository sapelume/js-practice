const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/27-fix-tofixed] output মেলে", () => {
  expectLines(F("fixed.js"), ["বিল: 30.50 টাকা"]);
});
