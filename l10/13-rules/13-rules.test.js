const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/13-rules] উত্তর মেলে", () => {
  expectLines(F("rules.js"), ["অর্ডার নেব: false", "ছুটি: true", "দোকান বন্ধ: false"]);
});
test("[l10/13-rules] code-এর নিয়ম: &&, || আর ! তিনটাই ব্যবহার করো।", () => {
  assert.match(source(F("rules.js")), /&&[\s\S]*\|\|[\s\S]*!/, "&&, || আর ! তিনটাই ব্যবহার করো।");
});
