const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/09-delivery] ঠিক উত্তর: n=10, skip=4, stop=7", () => {
  expectLines(F("delivery.js"), ["বক্স 1", "বক্স 2", "বক্স 3", "বক্স 5", "বক্স 6"], {"n": 10, "skip": 4, "stop": 7});
});
test("[l12/09-delivery] ঠিক উত্তর: n=5, skip=1, stop=99", () => {
  expectLines(F("delivery.js"), ["বক্স 2", "বক্স 3", "বক্স 4", "বক্স 5"], {"n": 5, "skip": 1, "stop": 99});
});
test("[l12/09-delivery] ঠিক উত্তর: n=8, skip=0, stop=3", () => {
  expectLines(F("delivery.js"), ["বক্স 1", "বক্স 2"], {"n": 8, "skip": 0, "stop": 3});
});
test("[l12/09-delivery] code-এর নিয়ম: continue আর break দুটোই লাগবে।", () => {
  assert.match(source(F("delivery.js")), /continue[\s\S]*break|break[\s\S]*continue/, "continue আর break দুটোই লাগবে।");
});
