const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/debug-3] output মেলে", () => {
  expectLines(F("day-end.js"), ["দিন শেষ", "বিক্রি: 22 বক্স", "বাকি: 1 জন"]);
});
test("[l09/debug-3] নোট comment হয়ে আছে", () => {
  assert.match(source(F("day-end.js")), /\/\/\s*কাল সকালে বাজার আগে/, "নোট মুছবে না; // দাও।");
});
