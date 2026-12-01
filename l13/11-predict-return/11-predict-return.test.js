const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/11-predict-return] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। show() নিজে 10 দেখায় কিন্তু ফেরত দেয় undefined; give() দেখায় না, 10 ফেরত দেয়; return-এর পরের লাইন চলে না।");
});
