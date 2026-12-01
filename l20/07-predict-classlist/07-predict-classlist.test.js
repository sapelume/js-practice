const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/07-predict-classlist] অনুমান Console-এর সাথে মেলে", async () => {
  const p = await openPage(__dirname);
  ;
  await p.settle();
  assert.deepStrictEqual(answers(F("predict.txt")), p.logs.join("\n").split("\n").map((l) => l.trim()).filter(Boolean), "toggle যোগ করলে true, বাদ দিলে false দেয়; remove-এর পরে featured বাকি একটায়; first-এ শুধু card থাকে।");
});
