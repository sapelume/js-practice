const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/01-order] ঠিক উত্তর: boxes=-3", () => {
  expectLines(F("order.js"), ["বক্সের সংখ্যা ঠিক নয়"], {"boxes": -3});
});
test("[l11/01-order] ঠিক উত্তর: boxes=0", () => {
  expectLines(F("order.js"), ["বক্সের সংখ্যা ঠিক নয়"], {"boxes": 0});
});
test("[l11/01-order] ঠিক উত্তর: boxes=3", () => {
  expectLines(F("order.js"), ["অর্ডার নেওয়া হলো"], {"boxes": 3});
});
test("[l11/01-order] code-এর নিয়ম: else দিয়ে দ্বিতীয় পথ লেখো।", () => {
  assert.match(source(F("order.js")), /\belse\b/, "else দিয়ে দ্বিতীয় পথ লেখো।");
});
