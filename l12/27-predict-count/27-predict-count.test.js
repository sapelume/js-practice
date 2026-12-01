const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/27-predict-count] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। শুরু আর শেষ দুটোই গোনো: 0 থেকে 5 (<=) ছয়টা; 1 থেকে 4 চারটা; 3, 6, 9 তিনটা।");
});
