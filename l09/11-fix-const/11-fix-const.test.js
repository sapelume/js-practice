const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/11-fix-const] output মেলে", () => {
  expectLines(F("counter.js"), ["ডেলিভারি: 1", "ডেলিভারি: 2", "ডেলিভারি: 3"]);
});
