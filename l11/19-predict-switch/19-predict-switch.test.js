const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/19-predict-switch] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। মেলা case-এ ঢোকার পর break না পেলে নিচে গড়িয়ে পড়ে, পরের case মেলে কি না দেখে না।");
});
