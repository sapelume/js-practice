const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/15-predict-instanceof] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), runArgs(F("code.js"), []).lines, "ValidationError আর NotFoundError-ও এক রকম Error; তাই kindA-তে প্রথম শর্তেই সব ধরা পড়ে। string কোনো Error নয়।");
});
