const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/mc1-quote] ঠিক উত্তর: boxes=2, km=1, note=null", () => {
  expectLines(F("quote.js"), ["ব্যাগ: ছোট ব্যাগ", "ডেলিভারি: 30 টাকা", "নোট: কোনো নোট নেই"], {"boxes": 2, "km": 1, "note": null});
});
test("[l11/mc1-quote] ঠিক উত্তর: boxes=6, km=4, note=\" ঝাল কম \"", () => {
  expectLines(F("quote.js"), ["ব্যাগ: মাঝারি ব্যাগ", "ডেলিভারি: 50 টাকা", "নোট: ঝাল কম"], {"boxes": 6, "km": 4, "note": " ঝাল কম "});
});
test("[l11/mc1-quote] ঠিক উত্তর: boxes=10, km=12, note=null", () => {
  expectLines(F("quote.js"), ["ব্যাগ: বড় ঝুড়ি", "ডেলিভারি: হয় না", "নোট: কোনো নোট নেই"], {"boxes": 10, "km": 12, "note": null});
});
