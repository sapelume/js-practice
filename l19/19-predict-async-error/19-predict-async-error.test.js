const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/19-predict-async-error] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), runArgs(F("code.js"), []).lines, "async function-এ throw মানে reject; await-এ সেটা catch-এ আসে। break-এর আগেও finally চলে। শেষ risky(9)-এর catch পরে চলে, main শেষের পরে।");
});
