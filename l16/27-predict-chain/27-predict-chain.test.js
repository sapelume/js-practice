const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/27-predict-chain] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। map-এর পরে হাতে শুধু লেখা, তার done নেই (undefined), তাই !undefined true, সব থাকে; আগে ছাঁকো, পরে বদলাও।");
});
