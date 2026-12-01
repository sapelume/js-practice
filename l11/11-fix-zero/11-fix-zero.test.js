const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/11-fix-zero] ঠিক উত্তর: price=0", () => {
  expectLines(F("price.js"), ["দাম: 0 টাকা"], {"price": 0});
});
test("[l11/11-fix-zero] ঠিক উত্তর: price=null", () => {
  expectLines(F("price.js"), ["দাম দেওয়া হয়নি"], {"price": null});
});
test("[l11/11-fix-zero] ঠিক উত্তর: price=120", () => {
  expectLines(F("price.js"), ["দাম: 120 টাকা"], {"price": 120});
});
