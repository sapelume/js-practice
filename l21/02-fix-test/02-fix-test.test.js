const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/02-fix-test] তোমার test ঠিক code-এ সব সবুজ (অন্তত 3টা test)", () => {
  const r = testsAgainst(__dirname, "cart-tests.js", {});
  assert.ok(r.tests >= 3, `test পাওয়া গেল ${r.tests}টা; অন্তত 3টা লেখো`);
  assert.strictEqual(r.code, 0, "ঠিক code-এ তোমার কোনো test লাল (মানে test-এর আশাটাই ভুল):\n" + r.out.split("\n").filter((l) => /not ok|expected|actual|Error/.test(l)).slice(0, 8).join("\n"));
});
test("[l21/02-fix-test] hidden bug 1: qty ভুলে গেছে", () => {
  const r = testsAgainst(__dirname, "cart-tests.js", {"cart.js": "// ঠিক code (বদলাবে না)\nfunction total(items) {\n  return items.reduce((sum, i) => sum + i.price, 0);\n}\n\nfunction names(items) {\n  return items.map((i) => i.name);\n}\n\nmodule.exports = { total, names };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। যে জিনিসের qty 2, তার হিসাব দেখো।");
});
test("[l21/02-fix-test] hidden bug 2: reduce-এ শুরুর মান নেই", () => {
  const r = testsAgainst(__dirname, "cart-tests.js", {"cart.js": "// ঠিক code (বদলাবে না)\nfunction total(items) {\n  return items.reduce((sum, i) => sum + i.price * i.qty);\n}\n\nfunction names(items) {\n  return items.map((i) => i.name);\n}\n\nmodule.exports = { total, names };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। খালি cart-এ কী হয়?");
});
test("[l21/02-fix-test] hidden bug 3: নাম উল্টো ক্রমে", () => {
  const r = testsAgainst(__dirname, "cart-tests.js", {"cart.js": "// ঠিক code (বদলাবে না)\nfunction total(items) {\n  return items.reduce((sum, i) => sum + i.price * i.qty, 0);\n}\n\nfunction names(items) {\n  return items.map((i) => i.name).reverse();\n}\n\nmodule.exports = { total, names };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। নামের ক্রম মেলাচ্ছ?");
});
