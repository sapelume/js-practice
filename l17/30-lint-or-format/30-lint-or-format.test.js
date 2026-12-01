const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/30-lint-or-format] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["Prettier", "ESLint", "Prettier", "ESLint", "Prettier", "ESLint"], "Prettier চেহারা গোছায়; ESLint মানে আর সম্ভাব্য ভুল ধরে।");
});
