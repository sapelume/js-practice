const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/01-first-tests] তোমার test ঠিক code-এ সব সবুজ (অন্তত 3টা test)", () => {
  const r = testsAgainst(__dirname, "money-tests.js", {});
  assert.ok(r.tests >= 3, `test পাওয়া গেল ${r.tests}টা; অন্তত 3টা লেখো`);
  assert.strictEqual(r.code, 0, "ঠিক code-এ তোমার কোনো test লাল (মানে test-এর আশাটাই ভুল):\n" + r.out.split("\n").filter((l) => /not ok|expected|actual|Error/.test(l)).slice(0, 8).join("\n"));
});
test("[l21/01-first-tests] hidden bug 1: ভ্যাটের হার ভুল", () => {
  const r = testsAgainst(__dirname, "money-tests.js", {"money.js": "// ঠিক code (বদলাবে না): ভ্যাট 5%, গোল করে\nfunction vat(amount) {\n  return Math.round(amount * 0.5);\n}\n\nfunction withVat(amount) {\n  return amount + vat(amount);\n}\n\nmodule.exports = { vat, withVat };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। vat(100) কত হওয়ার কথা?");
});
test("[l21/01-first-tests] hidden bug 2: গোল করা নেই", () => {
  const r = testsAgainst(__dirname, "money-tests.js", {"money.js": "// ঠিক code (বদলাবে না): ভ্যাট 5%, গোল করে\nfunction vat(amount) {\n  return amount * 0.05;\n}\n\nfunction withVat(amount) {\n  return amount + vat(amount);\n}\n\nmodule.exports = { vat, withVat };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। 30-এর মতো মান দাও, যেখানে ভ্যাট ভগ্নাংশ।");
});
test("[l21/01-first-tests] hidden bug 3: withVat শুধু ভ্যাট দেয়", () => {
  const r = testsAgainst(__dirname, "money-tests.js", {"money.js": "// ঠিক code (বদলাবে না): ভ্যাট 5%, গোল করে\nfunction vat(amount) {\n  return Math.round(amount * 0.05);\n}\n\nfunction withVat(amount) {\n  return vat(amount);\n}\n\nmodule.exports = { vat, withVat };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। withVat-এর test আছে?");
});
