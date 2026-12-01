const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/09-shop] output মেলে", () => {
  expectLines(F("shop.js"), ["রিনার রান্নাঘর", "আজকের অর্ডার: 20", "আজকের অর্ডার: 23"]);
});
test("[l09/09-shop] const আর let ঠিক জায়গায়", () => {
  const s = source(F("shop.js"));
  assert.match(s, /const\s+shopName\s*=/, "shopName বানাও const দিয়ে।");
  assert.match(s, /let\s+orders\s*=/, "orders বানাও let দিয়ে, কারণ এর মান বদলায়।");
  assert.match(s, /orders\s*=\s*orders\s*\+\s*3/, "orders = orders + 3 দিয়ে বাড়াও (23 হাতে লিখো না)।");
  assert.doesNotMatch(s, /\bvar\b/, "var নয়।");
});
