const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/mc3-percent] output মেলে", () => {
  expectLines(F("percent.js"), ["4টা কাজ, 3টা শেষ (75%)"]);
});
test("[l10/mc3-percent] code-এর নিয়ম: doneTasks ++ দিয়ে বাড়াও।", () => {
  assert.match(source(F("percent.js")), /\+\+/, "doneTasks ++ দিয়ে বাড়াও।");
});
