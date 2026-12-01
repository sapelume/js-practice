const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/32-predict-loop] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), runArgs(F("code.js"), []).lines, "আগে সাধারণ code (এক, চার, ছয়); তারপর Promise-এর লাইন (তিন, পাঁচ: যে আগে লাইনে দাঁড়িয়েছে); শেষে setTimeout (দুই)।");
});
