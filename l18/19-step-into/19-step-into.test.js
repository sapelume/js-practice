const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/19-step-into] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["total", "subtotal", "vat", "format", "total", "200"], "ভেতরের ডাক আগে চলে: format(total(...))-এ আগে total; total-এর ভেতরে subtotal, তারপর vat; শেষে format।");
});
