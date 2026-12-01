const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/23-good-question] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["রাখো", "বাদ", "রাখো", "রাখো", "বাদ", "রাখো", "রাখো"], "ভালো প্রশ্ন: লক্ষ্য, আশা বনাম পাওয়া, ছোট code (আর error-এর প্রথম লাইন), কী চেষ্টা করেছ। পুরো project বা \"কাজ করছে না\" নয়।");
});
