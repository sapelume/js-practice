const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/15-format-price] ফল: formatPrice(12050)", () => {
  expectCall(F("format.js"), "formatPrice", [12050], "120.50 টাকা", { mustNotLog: true });
});
test("[l13/15-format-price] ফল: formatPrice(1000, \"ডলার\")", () => {
  expectCall(F("format.js"), "formatPrice", [1000, "ডলার"], "10.00 ডলার", { mustNotLog: true });
});
test("[l13/15-format-price] ফল: formatPrice(0)", () => {
  expectCall(F("format.js"), "formatPrice", [0], "0.00 টাকা", { mustNotLog: true });
});
test("[l13/15-format-price] ফল: formatPrice(99)", () => {
  expectCall(F("format.js"), "formatPrice", [99], "0.99 টাকা", { mustNotLog: true });
});
test("[l13/15-format-price] ফল: formatPrice(123456)", () => {
  expectCall(F("format.js"), "formatPrice", [123456], "1234.56 টাকা", { mustNotLog: true });
});
