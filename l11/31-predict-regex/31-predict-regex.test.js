const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/31-predict-regex] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। ^ আর $ মানে পুরো লেখাটা ছাঁচে মিলতে হবে; শেষে space-ও বাড়তি অক্ষর। ^/$ না থাকলে ভেতরে কোথাও মিললেই হয়।");
});
