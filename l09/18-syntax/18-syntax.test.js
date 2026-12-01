const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/18-syntax] output মেলে", () => {
  expectLines(F("menu.js"), ["মুরগি ভাত", "ডিম খিচুড়ি", "সবজি রুটি"]);
});
