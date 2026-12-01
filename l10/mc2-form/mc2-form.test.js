const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/mc2-form] output মেলে", () => {
  expectLines(F("form.js"), ["নাম: sumi", "বক্স: 3", "সংখ্যা ঠিক: true", "নাম আছে: true"]);
});
test("[l10/mc2-form] code-এর নিয়ম: Number.isNaN দিয়ে যাচাই।", () => {
  assert.match(source(F("form.js")), /Number\.isNaN/, "Number.isNaN দিয়ে যাচাই।");
});
test("[l10/mc2-form] code-এর নিয়ম: দুই শর্ত && দিয়ে জোড়ো।", () => {
  assert.match(source(F("form.js")), /&&/, "দুই শর্ত && দিয়ে জোড়ো।");
});
