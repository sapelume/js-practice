const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/31-cooking-time] ফল: cookingTime(5)", () => {
  expectCall(F("cooking.js"), "cookingTime", [5], "35 মিনিট", { mustNotLog: true });
});
test("[l13/31-cooking-time] ফল: cookingTime(10)", () => {
  expectCall(F("cooking.js"), "cookingTime", [10], "1 ঘণ্টা", { mustNotLog: true });
});
test("[l13/31-cooking-time] ফল: cookingTime(15)", () => {
  expectCall(F("cooking.js"), "cookingTime", [15], "1 ঘণ্টা 15 মিনিট", { mustNotLog: true });
});
test("[l13/31-cooking-time] ফল: cookingTime(30)", () => {
  expectCall(F("cooking.js"), "cookingTime", [30], "2 ঘণ্টা 20 মিনিট", { mustNotLog: true });
});
test("[l13/31-cooking-time] ফল: cookingTime(0)", () => {
  expectCall(F("cooking.js"), "cookingTime", [0], "20 মিনিট", { mustNotLog: true });
});
test("[l13/31-cooking-time] ফল: cookingTime(40)", () => {
  expectCall(F("cooking.js"), "cookingTime", [40], "3 ঘণ্টা", { mustNotLog: true });
});
