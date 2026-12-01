const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/27-predict-storage] অনুমান Console-এর সাথে মেলে", async () => {
  const p = await openPage(__dirname);
  ;
  await p.settle();
  assert.deepStrictEqual(answers(F("predict.txt")), p.logs.join("\n").split("\n").map((l) => l.trim()).filter(Boolean), "storage সব লেখা (string) হিসেবে রাখে; না থাকলে null; object সরাসরি দিলে [object Object]; JSON দিয়ে ঠিক থাকে।");
});
