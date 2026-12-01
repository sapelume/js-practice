const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/19-predict-formdata] অনুমান Console-এর সাথে মেলে", async () => {
  const p = await openPage(__dirname);
  p.submit("#order");
  await p.settle();
  assert.deepStrictEqual(answers(F("predict.txt")), p.logs.join("\n").split("\n").map((l) => l.trim()).filter(Boolean), "FormData সব মান লেখা (string) হিসেবে দেয়; টিক না দেওয়া checkbox-এ null; select আর radio-তে বাছাই করাটা।");
});
