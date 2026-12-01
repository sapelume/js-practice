const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/07-predict-throw] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), runArgs(F("code.js")).lines, "throw হওয়ার সাথে সাথে পুরো program থামে (catch নেই): checkAge(15)-এর \"যাচাই\" পর্যন্ত, তারপর আর কিছু নয়।");
});
