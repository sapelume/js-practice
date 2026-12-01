const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/17-breakpoint] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["160", "0", "তেল", "280", "4", "614"], "হলুদ লাইন এখনো চলেনি: প্রথমবার total 0; তৃতীয়বার total = 160 + 120।");
});
