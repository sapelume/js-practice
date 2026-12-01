const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/09-box-price] ফল: boxPrice(3, 120)", () => {
  expectCall(F("price.js"), "boxPrice", [3, 120], 360, { mustNotLog: true });
});
test("[l13/09-box-price] ফল: boxPrice(2, 150)", () => {
  expectCall(F("price.js"), "boxPrice", [2, 150], 300, { mustNotLog: true });
});
test("[l13/09-box-price] ফল: boxPrice(0, 120)", () => {
  expectCall(F("price.js"), "boxPrice", [0, 120], 0, { mustNotLog: true });
});
test("[l13/09-box-price] ফল: boxPrice(7, 99)", () => {
  expectCall(F("price.js"), "boxPrice", [7, 99], 693, { mustNotLog: true });
});
test("[l13/09-box-price] ঠিক উত্তর: ", () => {
  expectLines(F("price.js"), ["মোট 660 টাকা"], {});
});
