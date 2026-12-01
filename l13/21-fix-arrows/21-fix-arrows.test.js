const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/21-fix-arrows] ফল: taka(12050)", () => {
  expectCall(F("broken-arrows.js"), "taka", [12050], "৳ 120.50", { mustNotLog: true });
});
test("[l13/21-fix-arrows] ফল: taka(5)", () => {
  expectCall(F("broken-arrows.js"), "taka", [5], "৳ 0.05", { mustNotLog: true });
});
test("[l13/21-fix-arrows] ঠিক উত্তর: ", () => {
  expectLines(F("broken-arrows.js"), ["360", "৳ 120.50"], {});
});
