const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/03-predict-callback] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। hi মানে function নিজে (\"function\"); hi() মানে ডেকে ফল নেওয়া (আগে \"হাই\" ছাপে, তারপর \"number\")। twice দুবার ডাকে।");
});
