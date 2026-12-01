const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/07-predict-this] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), runArgs(F("code.js"), []).lines, "this ঠিক হয় ডাকার সময়: dot-এর বাঁ দিকে যে আছে। কেউ না থাকলে undefined।");
});
