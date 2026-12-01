const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/13-refactor] ফল: report([{\"n\": \"চাল\", \"p\": 80, \"q\": 2}, {\"n\": \"ডাল\", \"p\": 120, \"q\": 1}, {\"n\": \"ভাঙা\", \"p\": 50, \"q\": 0}, {\"n\": \"ফ্রি\", \"p\": 0, \"q\": 3}, {\"n\": \"তেল\", \"p\": 190, \"q\": 1}])", () => {
  expectCall(F("report.js"), "report", [[{"n": "চাল", "p": 80, "q": 2}, {"n": "ডাল", "p": 120, "q": 1}, {"n": "ভাঙা", "p": 50, "q": 0}, {"n": "ফ্রি", "p": 0, "q": 3}, {"n": "তেল", "p": 190, "q": 1}]], "চাল: 168 টাকা\nডাল: 126 টাকা\nতেল: 200 টাকা\nমোট: 494 টাকা");
});
test("[l21/13-refactor] ফল: report([])", () => {
  expectCall(F("report.js"), "report", [[]], "মোট: 0 টাকা");
});
test("[l21/13-refactor] ফল: report([{\"n\": \"চা\", \"p\": 15, \"q\": 3}])", () => {
  expectCall(F("report.js"), "report", [[{"n": "চা", "p": 15, "q": 3}]], "চা: 47 টাকা\nমোট: 47 টাকা");
});
test("[l21/13-refactor] ফল: lineTotal({ n: \"x\", p: 100, q: 3 })", () => {
  assert.strictEqual(evalIn(F("report.js"), "lineTotal({ n: \"x\", p: 100, q: 3 })").value, 315, "`lineTotal({ n: \"x\", p: 100, q: 3 })` → আশা ছিল 315");
});
test("[l21/13-refactor] code-এর নিয়ম: `var` নয়।", () => {
  assert.doesNotMatch(source(F("report.js")), /\bvar\s/, "`var` নয়।");
});
test("[l21/13-refactor] code-এর নিয়ম: জাদুর সংখ্যার নাম `VAT_RATE`।", () => {
  assert.match(source(F("report.js")), /const\s+VAT_RATE/, "জাদুর সংখ্যার নাম `VAT_RATE`।");
});
test("[l21/13-refactor] code-এর নিয়ম: 0.05 একবারই", () => {
  assert.ok((source(F("report.js")).match(/0\.05/g) || []).length <= 1, "0.05 একবারই থাকবে (VAT_RATE-এ)।");
});
test("[l21/13-refactor] code-এর নিয়ম: `lineTotal` function বানাও।", () => {
  assert.match(source(F("report.js")), /function\s+lineTotal|lineTotal\s*=/, "`lineTotal` function বানাও।");
});
