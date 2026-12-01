const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/12-discount] ঠিক উত্তর: discount=0", () => {
  expectLines(F("discount.js"), ["ছাড় নেই, শূন্য টাকা"], {"discount": 0});
});
test("[l11/12-discount] ঠিক উত্তর: discount=null", () => {
  expectLines(F("discount.js"), ["ছাড় ঠিক হয়নি"], {"discount": null});
});
test("[l11/12-discount] ঠিক উত্তর: discount=50", () => {
  expectLines(F("discount.js"), ["ছাড় 50 টাকা"], {"discount": 50});
});
