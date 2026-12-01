const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/18-holiday] ঠিক উত্তর: day=\"শুক্র\"", () => {
  expectLines(F("holiday.js"), ["ছুটির খিচুড়ি"], {"day": "শুক্র"});
});
test("[l11/18-holiday] ঠিক উত্তর: day=\"শনি\"", () => {
  expectLines(F("holiday.js"), ["ছুটির খিচুড়ি"], {"day": "শনি"});
});
test("[l11/18-holiday] ঠিক উত্তর: day=\"রবি\"", () => {
  expectLines(F("holiday.js"), ["সাধারণ মেনু"], {"day": "রবি"});
});
test("[l11/18-holiday] code-এর নিয়ম: শুক্র আর শনি পরপর দুটো case, মাঝে কিছু ন", () => {
  assert.match(source(F("holiday.js")), /case\s*"শুক্র"\s*:\s*case\s*"শনি"\s*:/, "শুক্র আর শনি পরপর দুটো case, মাঝে কিছু নয়।");
});
