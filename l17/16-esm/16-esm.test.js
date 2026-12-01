const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/16-esm] চালালে: node app.mjs (কিছু না দিয়ে)", () => {
  const r = runArgs(F("app.mjs"), []);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["1250", "92.80 টাকা"], "node app.mjs (কিছু না দিয়ে): output মেলেনি");
});
test("[l17/16-esm] code-এর নিয়ম: format default export হবে।", () => {
  assert.match(source(F("money.mjs")), /export\s+default/, "format default export হবে।");
});
test("[l17/16-esm] code-এর নিয়ম: ES module-এ require নয়, export।", () => {
  assert.doesNotMatch(source(F("money.mjs")), /require\s*\(/, "ES module-এ require নয়, export।");
});
