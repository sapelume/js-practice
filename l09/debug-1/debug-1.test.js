const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/debug-1] output মেলে", () => {
  expectLines(F("rafi.js"), ["অর্ডার: 18", "অর্ডার: 21"]);
});
