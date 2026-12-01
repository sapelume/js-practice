const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/20-null-check] output মেলে", () => {
  expectLines(F("nullcheck.js"), ["false", "true", "object"]);
});
