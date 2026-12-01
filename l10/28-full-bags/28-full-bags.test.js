const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/28-full-bags] output মেলে", () => {
  expectLines(F("fullbags.js"), ["পুরো ব্যাগ: 5", "শেষ ব্যাগে: 3"]);
});
test("[l10/28-full-bags] code-এর নিয়ম: % দিয়ে বাকি বের করো।", () => {
  assert.match(source(F("fullbags.js")), /%/, "% দিয়ে বাকি বের করো।");
});
