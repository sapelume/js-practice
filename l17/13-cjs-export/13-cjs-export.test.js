const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/13-cjs-export] চালালে: node main.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("main.js"), []);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["105 টাকা", "263 টাকা", "1049 টাকা"], "node main.js (কিছু না দিয়ে): output মেলেনি");
});
test("[l17/13-cjs-export] code-এর নিয়ম: prices.js-এ module.exports লাগবে।", () => {
  assert.match(source(F("prices.js")), /module\.exports/, "prices.js-এ module.exports লাগবে।");
});
