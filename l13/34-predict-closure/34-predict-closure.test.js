const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/34-predict-closure] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। প্রতিটা makeBox() নতুন বক্স (n = 0); a নিজের বক্সে 2, 4, 6; b আর makeBox()() আলাদা বক্সে 2।");
});
