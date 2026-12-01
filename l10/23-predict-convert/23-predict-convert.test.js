const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/23-predict-convert] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। + একদিকে লেখা পেলে জোড়ে, বাঁ থেকে ডানে চলে; Number(\"\") চুপচাপ 0; NaN নিজের সাথেও মেলে না।");
});
