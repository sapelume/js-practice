const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/11-tdd-steps] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["লাল", "সবুজ", "গোছানো", "লাল", "লাল"], "নতুন test প্রথমে লাল হতেই হবে; তারপর সহজ code-এ সবুজ; তারপর test সবুজ রেখে গোছানো।");
});
