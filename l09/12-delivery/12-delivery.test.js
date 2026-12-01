const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/12-delivery] output মেলে", () => {
  expectLines(F("delivery.js"), ["পাঠানো: 15", "বাকি: 8"]);
});
test("[l09/12-delivery] হিসাব variable দিয়ে", () => {
  const s = source(F("delivery.js"));
  assert.match(s, /\blet\b/, "যেটা বদলায়, সেটা let দিয়ে।");
  assert.doesNotMatch(s, /console\.log\([^)]*,\s*(15|8)\s*\)/, "15 বা 8 হাতে লিখো না; variable থেকে দেখাও।");
});
