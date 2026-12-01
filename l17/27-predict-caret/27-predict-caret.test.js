const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/27-predict-caret] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["হ্যাঁ", "হ্যাঁ", "না", "না"], "^ মানে: প্রথম সংখ্যা (major) একই থাকবে, আর দেওয়া version-এর চেয়ে নিচে নয়।");
});
