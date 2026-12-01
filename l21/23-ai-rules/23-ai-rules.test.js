const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/23-ai-rules] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["ভুল", "ঠিক", "ঠিক", "ভুল", "ঠিক", "ভুল", "ভুল"], "না বুঝে, test ছাড়া কিছু নয়; package-এর নাম যাচাই (Lesson 17-এর typosquatting); XSS; আর M1-এ code লেখায় AI নিষেধ।");
});
