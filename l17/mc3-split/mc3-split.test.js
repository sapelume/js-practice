const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/mc3-split] চালালে: node shop.mjs (কিছু না দিয়ে)", () => {
  const r = runArgs(F("shop.mjs"), []);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["ডিম: 144", "রুটি: 40", "দুধ: 180", "মোট: 364"], "node shop.mjs (কিছু না দিয়ে): output মেলেনি");
});
