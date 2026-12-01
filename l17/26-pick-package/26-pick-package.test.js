const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/26-pick-package] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["নাও", "নিও না", "নিও না", "নিও না"], "পাঁচ প্রশ্ন: দরকার আছে? কতজন ব্যবহার করে? হালনাগাদ? আকার/dependency? নামের বানান ঠিক?");
});
