const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/independent] output হুবহু মেলে", () => {
  expectLines(F("tea-stall.js"), ["করিম ভাইয়ের চায়ের দোকান", "দোকান খোলা: সকাল 7টা", "আজকের তালিকা:", "- দুধ চা: 15 টাকা", "- লেবু চা: 10 টাকা", "- বিস্কুট: 5 টাকা", "সকালে বিক্রি: 40 কাপ", "দুপুর পর্যন্ত: 65 কাপ"]);
});
test("[l09/independent] নিয়ম মানা হয়েছে", () => {
  const s = source(F("tea-stall.js"));
  assert.ok((s.match(/\bconst\b/g) || []).length >= 2, "স্থির জিনিস (নাম, খোলার সময়) const-এ।");
  assert.match(s, /\blet\b/, "কাপের হিসাব let-এ, কারণ বাড়ে।");
  assert.doesNotMatch(s, /\bvar\b/, "var নয়।");
  assert.match(s, /^\s*\/\//m, "উপরে একটা // comment।");
  assert.match(s, /=\s*\w+\s*\+\s*25/, "দুপুরের সংখ্যা 25 যোগ করে আসবে, 65 হাতে লেখা নয়।");
  assert.doesNotMatch(s, /\b(let|const)\s+[a-zA-Z]\s*=/, "এক অক্ষরের নাম নয়।");
});
