const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/24-phone-prefix] ঠিক উত্তর: phone=null", () => {
  expectLines(F("prefix.js"), ["নম্বর নেই"], {"phone": null});
});
test("[l11/24-phone-prefix] ঠিক উত্তর: phone=\"01712345678\"", () => {
  expectLines(F("prefix.js"), ["017"], {"phone": "01712345678"});
});
test("[l11/24-phone-prefix] code-এর নিয়ম: if ছাড়া এক লাইনে।", () => {
  assert.doesNotMatch(source(F("prefix.js")), /\bif\s*\(/, "if ছাড়া এক লাইনে।");
});
