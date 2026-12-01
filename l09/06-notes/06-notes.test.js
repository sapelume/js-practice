const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/06-notes] file চলে আর output মেলে", () => {
  expectLines(F("notes.js"), ["আজ 22টা অর্ডার", "ঝাল কম: 5টা", "বাকি টাকা: 3 জন"]);
});
test("[l09/06-notes] নোটগুলো মুছে ফেলোনি, comment করেছ", () => {
  const s = source(F("notes.js"));
  for (const n of ["শুক্রবারে বাজার বন্ধ", "করিম ভাই ঝাল খান না", "মাসের শেষে হিসাব মেলাতে হবে"]) {
    assert.ok(s.includes("//") && s.includes(n), `নোট "${n}" খুঁজে পাইনি। মুছবে না, শুরুতে // দাও।`);
  }
});
