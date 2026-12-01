const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/22-fix-argv] চালালে: node add.js 5 7", () => {
  const r = runArgs(F("add.js"), ["5", "7"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["5 + 7 = 12"], "node add.js 5 7: output মেলেনি");
});
test("[l17/22-fix-argv] চালালে: node add.js 10 0.5", () => {
  const r = runArgs(F("add.js"), ["10", "0.5"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["10 + 0.5 = 10.5"], "node add.js 10 0.5: output মেলেনি");
});
test("[l17/22-fix-argv] চালালে: node add.js -3 3", () => {
  const r = runArgs(F("add.js"), ["-3", "3"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["-3 + 3 = 0"], "node add.js -3 3: output মেলেনি");
});
