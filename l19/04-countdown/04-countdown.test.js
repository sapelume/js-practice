const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/04-countdown] চালালে: node countdown.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("countdown.js"), []);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["3", "2", "1", "শুরু!"], "node countdown.js (কিছু না দিয়ে): output মেলেনি");
});
test("[l19/04-countdown] code-এর নিয়ম: setTimeout দিয়ে।", () => {
  assert.match(source(F("countdown.js")), /setTimeout/, "setTimeout দিয়ে।");
});
test("[l19/04-countdown] code-এর নিয়ম: অপেক্ষার জন্য while loop নয়।", () => {
  assert.doesNotMatch(source(F("countdown.js")), /while\s*\(/, "অপেক্ষার জন্য while loop নয়।");
});
test("[l19/04-countdown] সময় নেয় (অন্তত 500 ms)", () => {
  const t0 = Date.now();
  runArgs(F("countdown.js"));
  assert.ok(Date.now() - t0 >= 500, "সব একসাথে দেখাচ্ছে; 200 ms পর পর হওয়ার কথা।");
});
