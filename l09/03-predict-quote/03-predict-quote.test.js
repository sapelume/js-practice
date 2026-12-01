const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/03-predict-quote] অনুমান আসল output-এর সাথে মেলে", () => {
  const real = run(F("code.js")).lines;
  const mine = answers(F("predict.txt"));
  assert.deepStrictEqual(mine, real, "তোমার অনুমান আর আসল output মেলেনি। quote থাকলে লেখা, না থাকলে হিসাব।");
});
