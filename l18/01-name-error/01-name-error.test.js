const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/01-name-error] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["ReferenceError", "TypeError", "SyntaxError", "RangeError", "TypeError", "TypeError", "RangeError"], "নেই এমন নাম → ReferenceError; আছে, কিন্তু কাজটা চলে না (undefined.title, const বদলানো, নেই এমন method) → TypeError; লেখার নিয়ম ভাঙা → SyntaxError; সীমার বাইরে → RangeError।");
});
