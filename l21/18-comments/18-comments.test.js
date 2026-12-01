const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/18-comments] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["মুছো", "রাখো", "মুছো", "রাখো", "মুছো", "মুছো", "রাখো"], "comment শুধু \"কেন\"-এর জন্য; code-এর অনুবাদ, মিথ্যা comment আর মরা code মুছো (Git মনে রাখে)।");
});
