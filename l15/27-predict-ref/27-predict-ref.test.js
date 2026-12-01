const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/27-predict-ref] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। b = a একই বাড়ি (a.title রান্না); spread উপরের তলা কপি করে, কিন্তু customer ভাগ করা (a-তেও সুমি); সংখ্যা সত্যিই কপি হয়।");
});
