const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/22-text-bill] output মেলে", () => {
  expectLines(F("textbill.js"), ["বিল: 840 টাকা"]);
});
test("[l10/22-text-bill] code-এর নিয়ম: দুটোকেই Number() দিয়ে বদলাও।", () => {
  assert.match(source(F("textbill.js")), /Number\([\s\S]*Number\(/, "দুটোকেই Number() দিয়ে বদলাও।");
});
