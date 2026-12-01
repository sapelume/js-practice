const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/15-predict-this] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। this মানে dot-এর বাঁ দিকের object: a.hi() → নীলা, b.hi() → সুমি (একই function, আলাদা this)। arrow-এর নিজের this নেই।");
});
