const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/04-sum] output মেলে", () => {
  expectLines(F("sum.js"), ["মোট অর্ডার: 25"]);
});
test("[l09/04-sum] 25 হিসাব থেকে এসেছে", () => {
  assert.match(source(F("sum.js")), /20\s*\+\s*5/, "25 হাতে না লিখে 20 + 5 হিসাব দিয়ে আনো। (Hint: bracket-এর ভেতরে comma দিয়ে দুটো জিনিস দেওয়া যায়।)");
});
