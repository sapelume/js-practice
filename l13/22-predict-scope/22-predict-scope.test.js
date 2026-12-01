const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/22-predict-scope] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। day()-এর ভেতরে let total নতুন কৌটা (বাইরেরটা বদলায় না); spend()-এ let নেই, তাই বাইরেরটাই বদলায়।");
});
