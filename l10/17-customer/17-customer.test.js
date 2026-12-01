const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/17-customer] output মেলে", () => {
  expectLines(F("customer.js"), ["নাম: সুমি আপা", "phone: undefined", "ঠিকানা: null"]);
});
test("[l10/17-customer] code-এর নিয়ম: ঠিকানায় নিজে null রাখো।", () => {
  assert.match(source(F("customer.js")), /=\s*null/, "ঠিকানায় নিজে null রাখো।");
});
test("[l10/17-customer] code-এর নিয়ম: quote-এ \"undefined\"/\"null\" লিখো না; আসল ", () => {
  assert.doesNotMatch(source(F("customer.js")), /"undefined"|"null"/, "quote-এ \"undefined\"/\"null\" লিখো না; আসল মান রাখো।");
});
