const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/mc1-box-list] ঠিক উত্তর: n=4", () => {
  expectLines(F("boxlist.js"), ["বক্স 1: 120 টাকা", "বক্স 2: 120 টাকা", "বক্স 3: 120 টাকা + মিষ্টি", "বক্স 4: 120 টাকা", "মোট: 480.00 টাকা"], {"n": 4});
});
test("[l12/mc1-box-list] ঠিক উত্তর: n=1", () => {
  expectLines(F("boxlist.js"), ["বক্স 1: 120 টাকা", "মোট: 120.00 টাকা"], {"n": 1});
});
test("[l12/mc1-box-list] ঠিক উত্তর: n=6", () => {
  expectLines(F("boxlist.js"), ["বক্স 1: 120 টাকা", "বক্স 2: 120 টাকা", "বক্স 3: 120 টাকা + মিষ্টি", "বক্স 4: 120 টাকা", "বক্স 5: 120 টাকা", "বক্স 6: 120 টাকা + মিষ্টি", "মোট: 720.00 টাকা"], {"n": 6});
});
