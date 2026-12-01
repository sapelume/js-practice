const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/31-predict-eslint] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["3", "6", "9", "14"], "ব্যবহার না হওয়া variable (today), ==, ব্যবহার না হওয়া function, আর নেই এমন নাম (totl)। count পড়া হয়েছে (লাইন 13), তাই ঠিক আছে।");
});
