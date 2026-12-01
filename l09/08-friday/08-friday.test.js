const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/08-friday] output মেলে", () => {
  expectLines(F("friday.js"), ["শুক্রবারের রুটিন", "সকালে আগের দিনের কেনা মুরগি", "দুপুরে 15টা বক্স"]);
});
test("[l09/08-friday] comment আর বন্ধ করা লাইন আছে", () => {
  const s = source(F("friday.js"));
  assert.match(s, /^\s*\/\/(?!\s*console)/m, "উপরে একটা নোট-comment লাগবে (// দিয়ে)।");
  assert.match(s, /\/\/\s*console\.log\(/, "একটা console.log লাইন // দিয়ে বন্ধ রাখো।");
});
