const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/28-commit-types] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["feat", "fix", "test", "docs", "refactor", "chore", "feat", "fix"], "feat নতুন আচরণ, fix ভুল আচরণ ঠিক, test শুধু test, docs লেখা, refactor আচরণ একই, chore tool আর config।");
});
