const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/11-predict-compare] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। === ধরনও মেলায়; == নিজে ধরন বদলায় (তাই \"\" == 0 সত্যি!); বড়-ছোট হাত আলাদা।");
});
