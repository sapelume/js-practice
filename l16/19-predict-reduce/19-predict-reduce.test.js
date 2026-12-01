const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/19-predict-reduce] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। শুরুর মান খাতার প্রথম লেখা; callback যা ফেরত দেয় তা পরের ধাপের খাতা; reduce দিয়ে যোগ, সবচেয়ে বড়, জোড়া, গোনা সব হয়।");
});
