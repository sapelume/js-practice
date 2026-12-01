const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/04-throws] তোমার test ঠিক code-এ সব সবুজ (অন্তত 5টা test)", () => {
  const r = testsAgainst(__dirname, "qty-tests.js", {});
  assert.ok(r.tests >= 5, `test পাওয়া গেল ${r.tests}টা; অন্তত 5টা লেখো`);
  assert.strictEqual(r.code, 0, "ঠিক code-এ তোমার কোনো test লাল (মানে test-এর আশাটাই ভুল):\n" + r.out.split("\n").filter((l) => /not ok|expected|actual|Error/.test(l)).slice(0, 8).join("\n"));
});
test("[l21/04-throws] hidden bug 1: লেখা ফেরত দেয়, সংখ্যা নয়", () => {
  const r = testsAgainst(__dirname, "qty-tests.js", {"qty.js": "function parseQty(text) {\n  const t = String(text).trim();\n  if (t === \"\") throw new Error(\"পরিমাণ লেখা হয়নি\");\n  const n = Number(t);\n  if (Number.isNaN(n)) throw new Error(`\"${t}\" সংখ্যা নয়`);\n  if (!Number.isInteger(n)) throw new Error(`পরিমাণ পূর্ণ সংখ্যা হতে হবে, পেলাম ${t}`);\n  if (n <= 0) throw new Error(`পরিমাণ 0-এর বেশি হতে হবে, পেলাম ${t}`);\n  return t;\n}\n\nmodule.exports = { parseQty };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। ফলের type দেখো (strictEqual)।");
});
test("[l21/04-throws] hidden bug 2: 0 মেনে নেয়", () => {
  const r = testsAgainst(__dirname, "qty-tests.js", {"qty.js": "function parseQty(text) {\n  const t = String(text).trim();\n  if (t === \"\") throw new Error(\"পরিমাণ লেখা হয়নি\");\n  const n = Number(t);\n  if (Number.isNaN(n)) throw new Error(`\"${t}\" সংখ্যা নয়`);\n  if (!Number.isInteger(n)) throw new Error(`পরিমাণ পূর্ণ সংখ্যা হতে হবে, পেলাম ${t}`);\n  if (n < 0) throw new Error(`পরিমাণ 0-এর বেশি হতে হবে, পেলাম ${t}`);\n  return n;\n}\n\nmodule.exports = { parseQty };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। 0-এর test আছে?");
});
test("[l21/04-throws] hidden bug 3: ভগ্নাংশ মেনে নেয়", () => {
  const r = testsAgainst(__dirname, "qty-tests.js", {"qty.js": "function parseQty(text) {\n  const t = String(text).trim();\n  if (t === \"\") throw new Error(\"পরিমাণ লেখা হয়নি\");\n  const n = Number(t);\n  if (Number.isNaN(n)) throw new Error(`\"${t}\" সংখ্যা নয়`);\n  if (false) throw new Error(`পরিমাণ পূর্ণ সংখ্যা হতে হবে, পেলাম ${t}`);\n  if (n <= 0) throw new Error(`পরিমাণ 0-এর বেশি হতে হবে, পেলাম ${t}`);\n  return n;\n}\n\nmodule.exports = { parseQty };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। 2.5-এর test?");
});
test("[l21/04-throws] hidden bug 4: খালির message ভুল", () => {
  const r = testsAgainst(__dirname, "qty-tests.js", {"qty.js": "function parseQty(text) {\n  const t = String(text).trim();\n  if (t === \"\") throw new Error(\"ভুল\");\n  const n = Number(t);\n  if (Number.isNaN(n)) throw new Error(`\"${t}\" সংখ্যা নয়`);\n  if (!Number.isInteger(n)) throw new Error(`পরিমাণ পূর্ণ সংখ্যা হতে হবে, পেলাম ${t}`);\n  if (n <= 0) throw new Error(`পরিমাণ 0-এর বেশি হতে হবে, পেলাম ${t}`);\n  return n;\n}\n\nmodule.exports = { parseQty };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। throws-এ message মেলাচ্ছ?");
});
