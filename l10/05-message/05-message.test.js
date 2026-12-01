const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/05-message] message মেলে", () => {
  expectLines(F("message.js"), ["সুমি আপা, আপনার বিল 240 টাকা"]);
});
test("[l10/05-message] code-এর নিয়ম: template literal (backtick আর ${}) দিয়ে", () => {
  assert.match(source(F("message.js")), /`[^`]*\$\{\s*customer\s*\}[^`]*\$\{\s*total\s*\}/, "template literal (backtick আর ${}) দিয়ে বানাও।");
});
