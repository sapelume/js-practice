const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/29-delivery-fee] ফল: deliveryFee(5)", () => {
  expectCall(F("delivery.js"), "deliveryFee", [5], 50, { mustNotLog: true });
});
test("[l13/29-delivery-fee] ফল: deliveryFee(3)", () => {
  expectCall(F("delivery.js"), "deliveryFee", [3], 30, { mustNotLog: true });
});
test("[l13/29-delivery-fee] ফল: deliveryFee(4)", () => {
  expectCall(F("delivery.js"), "deliveryFee", [4], 40, { mustNotLog: true });
});
test("[l13/29-delivery-fee] ফল: deliveryFee(8)", () => {
  expectCall(F("delivery.js"), "deliveryFee", [8], 80, { mustNotLog: true });
});
test("[l13/29-delivery-fee] ফল: deliveryFee(9)", () => {
  expectCall(F("delivery.js"), "deliveryFee", [9], null, { mustNotLog: true });
});
test("[l13/29-delivery-fee] ফল: deliveryFee(0.5)", () => {
  expectCall(F("delivery.js"), "deliveryFee", [0.5], 30, { mustNotLog: true });
});
test("[l13/29-delivery-fee] ফল: deliveryFee(3.5)", () => {
  expectCall(F("delivery.js"), "deliveryFee", [3.5], 35, { mustNotLog: true });
});
test("[l13/29-delivery-fee] code-এর নিয়ম: অন্তত তিনটা ধাপের comment লেখো।", () => {
  assert.match(source(F("delivery.js")), /(\/\/.*\S.*\n[\s\S]*){3}/, "অন্তত তিনটা ধাপের comment লেখো।");
});
