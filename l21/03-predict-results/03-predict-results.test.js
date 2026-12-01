const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/03-predict-results] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["pass", "pass", "fail", "pass", "pass"], "\"40\" >= 33 JavaScript-এ true (লেখা সংখ্যায় বদলায়); গ-এর আশা ভুল ভাষায় (\"fail\" নয়, \"ফেল\")।");
});
