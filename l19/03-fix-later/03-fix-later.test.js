const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/03-fix-later] চালালে: node price.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("price.js"), []);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["দাম: 120 টাকা", "ভ্যাট সহ: 126 টাকা"], "node price.js (কিছু না দিয়ে): output মেলেনি");
});
