const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/17-read-error] ঠিক করার পর output", () => {
  expectLines(F("bill.js"), ["বিল শুরু", "করিম ভাই", "বিল শেষ"]);
});
test("[l09/17-read-error] error ঠিকমতো পড়েছ", () => {
  assert.deepStrictEqual(answers(F("error.txt")), ["ReferenceError", "2"], "error.txt মেলেনি: ধরন (…Error) আর উপরের লাইনের : এর পরের সংখ্যা।");
});
