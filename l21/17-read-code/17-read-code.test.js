const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/17-read-code] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["400", "2", "কম", "নেই", "false", "সীমা"], "পড়ার ধাপ: Map-এ কী আছে, sell কী বদলায়, lowStock কী ছাঁকে; filter-এর `[, item]` মানে প্রথম ঘর বাদ।");
});
