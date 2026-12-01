const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/mc1-weekly] output মেলে", () => {
  expectLines(F("weekly.js"), ["customer: করিম ভাই", "এই সপ্তাহে: 6 বক্স"]);
});
test("[l09/mc1-weekly] const, let আর comment", () => {
  const s = source(F("weekly.js"));
  assert.match(s, /const\s+customerName/, "customerName const দিয়ে।");
  assert.match(s, /let\s+weekBoxes\s*=\s*0/, "weekBoxes let দিয়ে, 0 থেকে।");
  assert.match(s, /^\s*\/\//m, "একটা // comment লাগবে।");
});
