const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/27-readme] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["রাখো", "রাখো", "রাখো", "বাদ", "রাখো", "রাখো", "বাদ"], "অচেনা কেউ 5 মিনিটে চালাতে পারবে: কী, install, command, test, data; গোপন মান বা পুরো code নয়।");
});
