const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/20-conditional] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["89", "-85", "-3175 275"], "শর্তওয়ালা breakpoint শুধু balance < 0 হলে থামে; প্রথমবার থামার মুহূর্তের day আর balance।");
});
