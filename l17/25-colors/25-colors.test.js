const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/25-colors] চালালে: node colors.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("colors.js"), []);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["[জরুরি] বাজার করা", "[শেষ] রান্না", "হিসাব মেলানো"], "node colors.js (কিছু না দিয়ে): output মেলেনি");
});
test("[l17/25-colors] code-এর নিয়ম: picocolors package require করো (dot slas", () => {
  assert.match(source(F("colors.js")), /require\(\s*["\']picocolors["\']\s*\)/, "picocolors package require করো (dot slash ছাড়া)।");
});
