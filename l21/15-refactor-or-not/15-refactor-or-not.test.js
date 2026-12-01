const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/15-refactor-or-not] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["refactor", "feat", "refactor", "fix", "refactor", "feat", "refactor"], "refactor মানে বাইরে থেকে আচরণ হুবহু একই; নতুন জিনিস feat; ভুল আচরণ ঠিক করা fix।");
});
