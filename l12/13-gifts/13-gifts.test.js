const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/13-gifts] ঠিক উত্তর: n=15", () => {
  expectLines(F("gifts.js"), ["3 মিষ্টি", "5 দই", "6 মিষ্টি", "9 মিষ্টি", "10 দই", "12 মিষ্টি", "15 মিষ্টি-দই"], {"n": 15});
});
test("[l12/13-gifts] ঠিক উত্তর: n=6", () => {
  expectLines(F("gifts.js"), ["3 মিষ্টি", "5 দই", "6 মিষ্টি"], {"n": 6});
});
test("[l12/13-gifts] ঠিক উত্তর: n=30", () => {
  expectLines(F("gifts.js"), ["3 মিষ্টি", "5 দই", "6 মিষ্টি", "9 মিষ্টি", "10 দই", "12 মিষ্টি", "15 মিষ্টি-দই", "18 মিষ্টি", "20 দই", "21 মিষ্টি", "24 মিষ্টি", "25 দই", "27 মিষ্টি", "30 মিষ্টি-দই"], {"n": 30});
});
