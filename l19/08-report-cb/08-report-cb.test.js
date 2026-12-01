const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/08-report-cb] চালালে: node report.js 1", () => {
  const r = runArgs(F("report.js"), ["1"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["রিনা: 2টা order, মোট 280 টাকা"], "node report.js 1: output মেলেনি");
});
test("[l19/08-report-cb] চালালে: node report.js 2", () => {
  const r = runArgs(F("report.js"), ["2"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["করিম: 0টা order, মোট 0 টাকা"], "node report.js 2: output মেলেনি");
});
test("[l19/08-report-cb] চালালে: node report.js 9", () => {
  const r = runArgs(F("report.js"), ["9"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["ভুল: user 9 পাওয়া যায়নি"], "node report.js 9: output মেলেনি");
});
