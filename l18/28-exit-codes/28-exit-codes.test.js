const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/28-exit-codes] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["0", "1", "1", "0", "-3", "4"], "console.error নিজে exit code বদলায় না, process.exitCode বদলায়; ধরা না পড়া throw-এ Node নিজেই 1 দেয়; console.log দিয়ে ভুলের খবর দিলে 0 থেকে যায়।");
});
