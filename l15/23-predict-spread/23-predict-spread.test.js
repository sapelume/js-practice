const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/23-predict-spread] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। spread-এ পরে যে আসে সে জেতে (b-তে task-এর false); আসল task বদলায় না; rest-এ বাকি ঘরগুলো (done)।");
});
