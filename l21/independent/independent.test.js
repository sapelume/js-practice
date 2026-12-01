const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/independent] ফল: discount(800)", () => {
  expectCall(F("discount.js"), "discount", [800], 800);
});
test("[l21/independent] ফল: discount(1000, \"save10\")", () => {
  expectCall(F("discount.js"), "discount", [1000, "save10"], 900);
});
test("[l21/independent] ফল: discount(999, \"EID20\")", () => {
  expectCall(F("discount.js"), "discount", [999, "EID20"], 799);
});
test("[l21/independent] ফল: discount(499, \"SAVE10\")", () => {
  expectCall(F("discount.js"), "discount", [499, "SAVE10"], 499);
});
test("[l21/independent] ফল: discount(500, \"SAVE10\")", () => {
  expectCall(F("discount.js"), "discount", [500, "SAVE10"], 450);
});
test("[l21/independent] ফল: discount(700, \"\")", () => {
  expectCall(F("discount.js"), "discount", [700, ""], 700);
});
test("[l21/independent] ফল: অচেনা code", () => {
  assert.strictEqual(evalIn(F("discount.js"), "(() => { try { discount(800, \"FREE\"); return \"error হয়নি\"; } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: অচেনা code: FREE", "`(() => { try { discount(800, \"FREE\"); return \"error হয়নি\"; } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: অচেনা code: FREE\"");
});
test("[l21/independent] ফল: ঋণাত্মক দাম", () => {
  assert.strictEqual(evalIn(F("discount.js"), "(() => { try { discount(-1); return \"error হয়নি\"; } catch (e) { return e.name; } })()").value, "RangeError", "`(() => { try { discount(-1); return \"error হয়নি\"; } catch (e) { return e.name; } })()` → আশা ছিল \"RangeError\"");
});
test("[l21/independent] তোমার test ঠিক code-এ সব সবুজ (অন্তত 4টা test)", () => {
  const r = testsAgainst(__dirname, "discount-tests.js", {"discount.js": "function discount(total, code) {\n  if (!Number.isFinite(total) || total < 0) throw new RangeError(\"মোট দাম 0 বা বেশি সংখ্যা হবে\");\n  if (code === undefined || code === \"\") return total;\n  const rules = { SAVE10: 0.1, EID20: 0.2 };\n  const rate = rules[code.toUpperCase()];\n  if (rate === undefined) throw new Error(`অচেনা code: ${code}`);\n  if (total < 500) return total;\n  return Math.round(total * (1 - rate));\n}\n\nmodule.exports = { discount };\n"});
  assert.ok(r.tests >= 4, `test পাওয়া গেল ${r.tests}টা; অন্তত 4টা লেখো`);
  assert.strictEqual(r.code, 0, "ঠিক code-এ তোমার কোনো test লাল (মানে test-এর আশাটাই ভুল):\n" + r.out.split("\n").filter((l) => /not ok|expected|actual|Error/.test(l)).slice(0, 8).join("\n"));
});
test("[l21/independent] hidden bug 1: 500-এ ছাড় নেই", () => {
  const r = testsAgainst(__dirname, "discount-tests.js", {"discount.js": "function discount(total, code) {\n  if (!Number.isFinite(total) || total < 0) throw new RangeError(\"মোট দাম 0 বা বেশি সংখ্যা হবে\");\n  if (code === undefined || code === \"\") return total;\n  const rules = { SAVE10: 0.1, EID20: 0.2 };\n  const rate = rules[code.toUpperCase()];\n  if (rate === undefined) throw new Error(`অচেনা code: ${code}`);\n  if (total <= 500) return total;\n  return Math.round(total * (1 - rate));\n}\n\nmodule.exports = { discount };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। 500 দাও।");
});
test("[l21/independent] hidden bug 2: বড়-ছোট হাত মানে না", () => {
  const r = testsAgainst(__dirname, "discount-tests.js", {"discount.js": "function discount(total, code) {\n  if (!Number.isFinite(total) || total < 0) throw new RangeError(\"মোট দাম 0 বা বেশি সংখ্যা হবে\");\n  if (code === undefined || code === \"\") return total;\n  const rules = { SAVE10: 0.1, EID20: 0.2 };\n  const rate = rules[code];\n  if (rate === undefined) throw new Error(`অচেনা code: ${code}`);\n  if (total < 500) return total;\n  return Math.round(total * (1 - rate));\n}\n\nmodule.exports = { discount };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। \"save10\" দাও।");
});
test("[l21/independent] hidden bug 3: অচেনা code-এ চুপ", () => {
  const r = testsAgainst(__dirname, "discount-tests.js", {"discount.js": "function discount(total, code) {\n  if (!Number.isFinite(total) || total < 0) throw new RangeError(\"মোট দাম 0 বা বেশি সংখ্যা হবে\");\n  if (code === undefined || code === \"\") return total;\n  const rules = { SAVE10: 0.1, EID20: 0.2 };\n  const rate = rules[code.toUpperCase()];\n  if (rate === undefined) return total;\n  if (total < 500) return total;\n  return Math.round(total * (1 - rate));\n}\n\nmodule.exports = { discount };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। \"FREE\" দাও।");
});
test("[l21/independent] hidden bug 4: গোল করে না", () => {
  const r = testsAgainst(__dirname, "discount-tests.js", {"discount.js": "function discount(total, code) {\n  if (!Number.isFinite(total) || total < 0) throw new RangeError(\"মোট দাম 0 বা বেশি সংখ্যা হবে\");\n  if (code === undefined || code === \"\") return total;\n  const rules = { SAVE10: 0.1, EID20: 0.2 };\n  const rate = rules[code.toUpperCase()];\n  if (rate === undefined) throw new Error(`অচেনা code: ${code}`);\n  if (total < 500) return total;\n  return total * (1 - rate);\n}\n\nmodule.exports = { discount };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। 999-এর মতো দাম।");
});
