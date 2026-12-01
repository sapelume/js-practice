const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/32-order-code] ঠিক উত্তর: code=\"SA-0412\"", () => {
  expectLines(F("ordercode.js"), ["code ঠিক আছে"], {"code": "SA-0412"});
});
test("[l11/32-order-code] ভুলে থামে: code=\"sa-0412\"", () => {
  expectError(F("ordercode.js"), "code-এর আকার ঠিক নয়", {"code": "sa-0412"});
});
test("[l11/32-order-code] ভুলে থামে: code=\"SA0412\"", () => {
  expectError(F("ordercode.js"), "code-এর আকার ঠিক নয়", {"code": "SA0412"});
});
test("[l11/32-order-code] ভুলে থামে: code=\"SA-04123\"", () => {
  expectError(F("ordercode.js"), "code-এর আকার ঠিক নয়", {"code": "SA-04123"});
});
