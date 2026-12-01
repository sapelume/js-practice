const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/21-greet] চালালে: node greet.js রিনা", () => {
  const r = runArgs(F("greet.js"), ["রিনা"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["হ্যালো, রিনা!"], "node greet.js রিনা: output মেলেনি");
});
test("[l17/21-greet] চালালে: node greet.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("greet.js"), []);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["হ্যালো, বন্ধু!"], "node greet.js (কিছু না দিয়ে): output মেলেনি");
});
test("[l17/21-greet] চালালে: node greet.js \"করিম ভাই\"", () => {
  const r = runArgs(F("greet.js"), ["করিম ভাই"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["হ্যালো, করিম ভাই!"], "node greet.js \"করিম ভাই\": output মেলেনি");
});
test("[l17/21-greet] code-এর নিয়ম: নাম process.argv থেকে নাও।", () => {
  assert.match(source(F("greet.js")), /process\.argv/, "নাম process.argv থেকে নাও।");
});
