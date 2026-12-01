const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/14-case] output মেলে", () => {
  expectLines(F("case.js"), ["মোট কাজ: 5", "শেষ হয়েছে: 2"]);
});
