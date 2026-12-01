const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/23-predict-sort] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। তুলনা ছাড়া sort লেখার মতো সাজায় (1, 10, 100, 9); sort আসলটাই বদলায় আর সেটাই ফেরত দেয় (c === b)।");
});
