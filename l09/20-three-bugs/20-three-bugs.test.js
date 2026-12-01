const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/20-three-bugs] output মেলে", () => {
  expectLines(F("order.js"), ["অর্ডার নিলাম: সুমি আপা", "বক্স: 2", "বক্স: 3"]);
});
