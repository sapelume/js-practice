const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/07-fix-order] ঠিক উত্তর: boxes=0", () => {
  expectLines(F("fixorder.js"), ["বক্সের সংখ্যা ঠিক নয়"], {"boxes": 0});
});
test("[l11/07-fix-order] ঠিক উত্তর: boxes=1", () => {
  expectLines(F("fixorder.js"), ["ছোট ব্যাগ"], {"boxes": 1});
});
test("[l11/07-fix-order] ঠিক উত্তর: boxes=3", () => {
  expectLines(F("fixorder.js"), ["ছোট ব্যাগ"], {"boxes": 3});
});
test("[l11/07-fix-order] ঠিক উত্তর: boxes=4", () => {
  expectLines(F("fixorder.js"), ["মাঝারি ব্যাগ"], {"boxes": 4});
});
test("[l11/07-fix-order] ঠিক উত্তর: boxes=8", () => {
  expectLines(F("fixorder.js"), ["মাঝারি ব্যাগ"], {"boxes": 8});
});
test("[l11/07-fix-order] ঠিক উত্তর: boxes=9", () => {
  expectLines(F("fixorder.js"), ["বড় ঝুড়ি"], {"boxes": 9});
});
test("[l11/07-fix-order] ঠিক উত্তর: boxes=15", () => {
  expectLines(F("fixorder.js"), ["বড় ঝুড়ি"], {"boxes": 15});
});
