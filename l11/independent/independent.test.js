const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/independent] ঠিক উত্তর: name=\"করিম ভাই\", cups=\"12\", phone=\"01812345678\", hour=9", () => {
  expectLines(F("tea-order.js"), ["অর্ডার: করিম ভাই, 12 কাপ", "দাম: 180.00 টাকা", "ছাড়: 18.00 টাকা", "ডেলিভারি: 20 টাকা", "মোট: 182.00 টাকা"], {"name": "করিম ভাই", "cups": "12", "phone": "01812345678", "hour": 9});
});
test("[l11/independent] ঠিক উত্তর: name=\"অফিস\", cups=\"25\", phone=\"01712345678\", hour=15", () => {
  expectLines(F("tea-order.js"), ["অর্ডার: অফিস, 25 কাপ", "দাম: 375.00 টাকা", "ছাড়: 37.50 টাকা", "ডেলিভারি: ফ্রি", "মোট: 337.50 টাকা"], {"name": "অফিস", "cups": "25", "phone": "01712345678", "hour": 15});
});
test("[l11/independent] ঠিক উত্তর: name=\"রাফি\", cups=\"3\", phone=\"01912345678\", hour=20", () => {
  expectLines(F("tea-order.js"), ["অর্ডার: রাফি, 3 কাপ", "দাম: 45.00 টাকা", "ছাড়: 0.00 টাকা", "ডেলিভারি: 20 টাকা", "মোট: 65.00 টাকা"], {"name": "রাফি", "cups": "3", "phone": "01912345678", "hour": 20});
});
test("[l11/independent] ভুলে থামে: name=\"  \", cups=\"3\", phone=\"01912345678\", hour=10", () => {
  expectError(F("tea-order.js"), "নাম দিতে হবে", {"name": "  ", "cups": "3", "phone": "01912345678", "hour": 10});
});
test("[l11/independent] ভুলে থামে: name=\"রাফি\", cups=\"অনেক\", phone=\"01912345678\", hour=10", () => {
  expectError(F("tea-order.js"), "কাপ 1 থেকে 50-এর মধ্যে সংখ্যা হতে হবে", {"name": "রাফি", "cups": "অনেক", "phone": "01912345678", "hour": 10});
});
test("[l11/independent] ভুলে থামে: name=\"রাফি\", cups=\"60\", phone=\"01912345678\", hour=10", () => {
  expectError(F("tea-order.js"), "কাপ 1 থেকে 50-এর মধ্যে সংখ্যা হতে হবে", {"name": "রাফি", "cups": "60", "phone": "01912345678", "hour": 10});
});
test("[l11/independent] ভুলে থামে: name=\"রাফি\", cups=\"3\", phone=\"1234\", hour=10", () => {
  expectError(F("tea-order.js"), "phone নম্বর ঠিক নয়", {"name": "রাফি", "cups": "3", "phone": "1234", "hour": 10});
});
test("[l11/independent] ভুলে থামে: name=\"রাফি\", cups=\"3\", phone=\"01912345678\", hour=22", () => {
  expectError(F("tea-order.js"), "দোকান বন্ধ", {"name": "রাফি", "cups": "3", "phone": "01912345678", "hour": 22});
});
test("[l11/independent] ভুলে থামে: name=\"রাফি\", cups=\"3\", phone=\"01912345678\", hour=6", () => {
  expectError(F("tea-order.js"), "দোকান বন্ধ", {"name": "রাফি", "cups": "3", "phone": "01912345678", "hour": 6});
});
test("[l11/independent] code-এর নিয়ম: কাপ Number() দিয়ে বদলাও।", () => {
  assert.match(source(F("tea-order.js")), /Number\(/, "কাপ Number() দিয়ে বদলাও।");
});
test("[l11/independent] code-এর নিয়ম: ডেলিভারির জন্য ternary।", () => {
  assert.match(source(F("tea-order.js")), /\?[^?.:]+:/, "ডেলিভারির জন্য ternary।");
});
test("[l11/independent] code-এর নিয়ম: == নয়।", () => {
  assert.doesNotMatch(source(F("tea-order.js")), /[^=!]==[^=]/, "== নয়।");
});
