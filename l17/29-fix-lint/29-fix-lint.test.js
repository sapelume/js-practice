const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/29-fix-lint] চালালে: node orders.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("orders.js"), []);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["আজকের বিক্রি: 750 টাকা"], "node orders.js (কিছু না দিয়ে): output মেলেনি");
});
test("[l17/29-fix-lint] code-এর নিয়ম: `var` নয়।", () => {
  assert.doesNotMatch(source(F("orders.js")), /\bvar\s/, "`var` নয়।");
});
test("[l17/29-fix-lint] code-এর নিয়ম: `==` নয়, `===`।", () => {
  assert.doesNotMatch(source(F("orders.js")), /[^=!]==[^=]/, "`==` নয়, `===`।");
});
test("[l17/29-fix-lint] code-এর নিয়ম: ব্যবহার না হওয়া variable মুছে ফেলো।", () => {
  assert.doesNotMatch(source(F("orders.js")), /\bunused\b/, "ব্যবহার না হওয়া variable মুছে ফেলো।");
});
test("[l17/29-fix-lint] code-এর নিয়ম: label কখনো বদলায় না, তাই const।", () => {
  assert.doesNotMatch(source(F("orders.js")), /let\s+label/, "label কখনো বদলায় না, তাই const।");
});
