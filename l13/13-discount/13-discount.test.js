const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/13-discount] ফল: afterDiscount(1200)", () => {
  expectCall(F("discount.js"), "afterDiscount", [1200], 1080, { mustNotLog: true });
});
test("[l13/13-discount] ফল: afterDiscount(1000)", () => {
  expectCall(F("discount.js"), "afterDiscount", [1000], 900, { mustNotLog: true });
});
test("[l13/13-discount] ফল: afterDiscount(999)", () => {
  expectCall(F("discount.js"), "afterDiscount", [999], 949, { mustNotLog: true });
});
test("[l13/13-discount] ফল: afterDiscount(500)", () => {
  expectCall(F("discount.js"), "afterDiscount", [500], 475, { mustNotLog: true });
});
test("[l13/13-discount] ফল: afterDiscount(499)", () => {
  expectCall(F("discount.js"), "afterDiscount", [499], 499, { mustNotLog: true });
});
test("[l13/13-discount] ফল: afterDiscount(0)", () => {
  expectCall(F("discount.js"), "afterDiscount", [0], 0, { mustNotLog: true });
});
