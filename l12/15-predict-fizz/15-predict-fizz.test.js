const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/15-predict-fizz] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। এখানে % 15-এর শর্ত দ্বিতীয়তে, তাই 15 তিনের দরজাতেই আটকে যায়। প্রথম সত্যিটাই চলে।");
});
