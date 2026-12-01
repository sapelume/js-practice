const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/02-menu] মেনু হুবহু মেলে", () => {
  expectLines(F("menu.js"), ["আজকের মেনু", "মুরগি ভাত - 120 টাকা", "ডিম খিচুড়ি - 90 টাকা", "সবজি রুটি - 70 টাকা"]);
});
