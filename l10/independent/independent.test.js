const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/independent] output হুবহু মেলে", () => {
  expectLines(F("tea-day.js"), ["আজ বিক্রি: 65 কাপ", "আয়: 975.00 টাকা", "খরচ: 412.50 টাকা", "লাভ: 562.50 টাকা", "লাভের হার: 58%", "ভালো দিন: true"]);
});
test("[l10/independent] নিয়ম মানা হয়েছে", () => {
  const s = source(F("tea-day.js"));
  assert.ok((s.match(/Number\(/g) || []).length >= 3, "তিনটা লেখাই Number() দিয়ে বদলাও।");
  assert.match(s, /\* ?100|100 ?\*/, "টাকাকে পয়সায় নিতে 100 দিয়ে গুণ করো।");
  assert.match(s, /Math\.round/, "পয়সা আর হার Math.round দিয়ে গোল করো।");
  assert.match(s, /&&/, "ভালো দিনের দুই শর্ত && দিয়ে।");
  assert.doesNotMatch(s, /[^=!]==[^=]/, "== নয়।");
  assert.doesNotMatch(s, /975|562|58%/, "ফলাফল হাতে লিখো না।");
});
