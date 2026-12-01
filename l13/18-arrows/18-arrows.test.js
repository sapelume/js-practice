const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/18-arrows] ফল: double(21)", () => {
  expectCall(F("arrows.js"), "double", [21], 42, { mustNotLog: true });
});
test("[l13/18-arrows] ফল: double(0)", () => {
  expectCall(F("arrows.js"), "double", [0], 0, { mustNotLog: true });
});
test("[l13/18-arrows] ফল: double(-3)", () => {
  expectCall(F("arrows.js"), "double", [-3], -6, { mustNotLog: true });
});
test("[l13/18-arrows] ফল: boxPrice(3, 120)", () => {
  expectCall(F("arrows.js"), "boxPrice", [3, 120], 360, { mustNotLog: true });
});
test("[l13/18-arrows] ফল: isEven(4)", () => {
  expectCall(F("arrows.js"), "isEven", [4], true, { mustNotLog: true });
});
test("[l13/18-arrows] ফল: isEven(7)", () => {
  expectCall(F("arrows.js"), "isEven", [7], false, { mustNotLog: true });
});
test("[l13/18-arrows] ফল: isEven(0)", () => {
  expectCall(F("arrows.js"), "isEven", [0], true, { mustNotLog: true });
});
test("[l13/18-arrows] code-এর নিয়ম: এখানে function শব্দ নয়; arrow দিয়ে।", () => {
  assert.doesNotMatch(source(F("arrows.js")), /\bfunction\b/, "এখানে function শব্দ নয়; arrow দিয়ে।");
});
