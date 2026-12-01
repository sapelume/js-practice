const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/01-days] ঠিক উত্তর: sales=[12, 15, 10]", () => {
  expectLines(F("days.js"), ["দিন 1: 12", "দিন 2: 15", "দিন 3: 10"], {"sales": [12, 15, 10]});
});
test("[l14/01-days] ঠিক উত্তর: sales=[5]", () => {
  expectLines(F("days.js"), ["দিন 1: 5"], {"sales": [5]});
});
test("[l14/01-days] ঠিক উত্তর: sales=[12, 15, 10, 18, 20, 0, 22]", () => {
  expectLines(F("days.js"), ["দিন 1: 12", "দিন 2: 15", "দিন 3: 10", "দিন 4: 18", "দিন 5: 20", "দিন 6: 0", "দিন 7: 22"], {"sales": [12, 15, 10, 18, 20, 0, 22]});
});
test("[l14/01-days] code-এর নিয়ম: length দিয়ে loop লেখো, সংখ্যা হাতে নয়।", () => {
  assert.match(source(F("days.js")), /\.length/, "length দিয়ে loop লেখো, সংখ্যা হাতে নয়।");
});
