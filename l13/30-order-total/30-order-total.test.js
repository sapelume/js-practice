const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/30-order-total] ফল: orderTotal(2, 5)", () => {
  expectCall(F("ordertotal.js"), "orderTotal", [2, 5], 29000, { mustNotLog: true });
});
test("[l13/30-order-total] ফল: orderTotal(1, 1)", () => {
  expectCall(F("ordertotal.js"), "orderTotal", [1, 1], 15000, { mustNotLog: true });
});
test("[l13/30-order-total] ফল: orderTotal(3, 9)", () => {
  expectCall(F("ordertotal.js"), "orderTotal", [3, 9], null, { mustNotLog: true });
});
test("[l13/30-order-total] ফল: orderTotal(0, 3)", () => {
  expectCall(F("ordertotal.js"), "orderTotal", [0, 3], 3000, { mustNotLog: true });
});
