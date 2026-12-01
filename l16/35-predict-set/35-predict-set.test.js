const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/35-predict-set] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। Set-এ একই জিনিস একবার; Map-এ পড়তে get, bracket নয় (undefined); Map সরাসরি JSON হয় না ({}), আগে Object.fromEntries।");
});
