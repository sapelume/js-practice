const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/mc1-receipt] রসিদ মেলে", () => {
  expectLines(F("receipt.js"), ["রিনার রান্নাঘর", "customer: সুমি আপা", "2 × মুরগি ভাত = 240.00", "1 × সালাদ = 10.50", "মোট: 250.50 টাকা"]);
});
test("[l10/mc1-receipt] code-এর নিয়ম: template literal ব্যবহার করো।", () => {
  assert.match(source(F("receipt.js")), /`/, "template literal ব্যবহার করো।");
});
test("[l10/mc1-receipt] code-এর নিয়ম: টাকার অঙ্ক হাতে লিখো না; পয়সায় হিসাব ক", () => {
  assert.doesNotMatch(source(F("receipt.js")), /250\.5|240\.0|10\.5/, "টাকার অঙ্ক হাতে লিখো না; পয়সায় হিসাব করো।");
});
