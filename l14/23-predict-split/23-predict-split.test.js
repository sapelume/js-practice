const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/23-predict-split] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। split চিহ্ন বাদ দিয়ে ভাঙে; join-এ কিছু না দিলে comma; ফাঁকা লেখায় split করলে অক্ষরে ভাঙে।");
});
