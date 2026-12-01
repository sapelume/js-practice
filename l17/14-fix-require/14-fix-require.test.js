const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/14-fix-require] চালালে: node report.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("report.js"), []);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["গড়: 77.75", "সর্বোচ্চ: 90"], "node report.js (কিছু না দিয়ে): output মেলেনি");
});
