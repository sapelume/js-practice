const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/02-dom-tree] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["3", "main", "h1", "ডাল", "p", "চাল"], "গাছ: main → h1, ul#list (3টা li), p (ভেতরে span#count); querySelector প্রথম মিলটাই দেয়।");
});
