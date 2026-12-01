const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/11-predict-event] অনুমান Console-এর সাথে মেলে", async () => {
  const p = await openPage(__dirname);
  p.click("#b"); p.click("#a"); p.click("#b");
  await p.settle();
  assert.deepStrictEqual(answers(F("predict.txt")), p.logs.join("\n").split("\n").map((l) => l.trim()).filter(Boolean), "file একবার চলে; প্রতিটা click-এ সেই button-এর সব listener, বসানোর ক্রমে; clicks সব button মিলিয়ে বাড়ে।");
});
