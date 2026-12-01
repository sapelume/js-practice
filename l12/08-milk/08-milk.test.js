const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/08-milk] ঠিক উত্তর: stockMl=10000, dailyMl=1500", () => {
  expectLines(F("milk.js"), ["6 দিন, বাকি 1000 মিলিলিটার"], {"stockMl": 10000, "dailyMl": 1500});
});
test("[l12/08-milk] ঠিক উত্তর: stockMl=3000, dailyMl=1000", () => {
  expectLines(F("milk.js"), ["3 দিন, বাকি 0 মিলিলিটার"], {"stockMl": 3000, "dailyMl": 1000});
});
test("[l12/08-milk] ঠিক উত্তর: stockMl=500, dailyMl=1500", () => {
  expectLines(F("milk.js"), ["0 দিন, বাকি 500 মিলিলিটার"], {"stockMl": 500, "dailyMl": 1500});
});
test("[l12/08-milk] code-এর নিয়ম: while দিয়ে লেখো।", () => {
  assert.match(source(F("milk.js")), /while\s*\(/, "while দিয়ে লেখো।");
});
