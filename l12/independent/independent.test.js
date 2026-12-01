const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/independent] ঠিক উত্তর: target=1000", () => {
  expectLines(F("savings.js"), ["লক্ষ্য পূরণ: 19 দিনে", "জমা: 1100 টাকা", "শুক্রবার বাদ: 2"], {"target": 1000});
});
test("[l12/independent] ঠিক উত্তর: target=100", () => {
  expectLines(F("savings.js"), ["লক্ষ্য পূরণ: 4 দিনে", "জমা: 110 টাকা", "শুক্রবার বাদ: 0"], {"target": 100});
});
test("[l12/independent] ঠিক উত্তর: target=20", () => {
  expectLines(F("savings.js"), ["লক্ষ্য পূরণ: 1 দিনে", "জমা: 20 টাকা", "শুক্রবার বাদ: 0"], {"target": 20});
});
test("[l12/independent] ঠিক উত্তর: target=5000", () => {
  expectLines(F("savings.js"), ["লক্ষ্য পূরণ: 45 দিনে", "জমা: 5025 টাকা", "শুক্রবার বাদ: 6"], {"target": 5000});
});
test("[l12/independent] code-এর নিয়ম: শুক্রবার বাদ দিতে continue।", () => {
  assert.match(source(F("savings.js")), /continue/, "শুক্রবার বাদ দিতে continue।");
});
