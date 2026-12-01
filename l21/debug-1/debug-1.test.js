const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/debug-1] তোমার test ঠিক code-এ সব সবুজ (অন্তত 3টা test)", () => {
  const r = testsAgainst(__dirname, "util-tests.js", {});
  assert.ok(r.tests >= 3, `test পাওয়া গেল ${r.tests}টা; অন্তত 3টা লেখো`);
  assert.strictEqual(r.code, 0, "ঠিক code-এ তোমার কোনো test লাল (মানে test-এর আশাটাই ভুল):\n" + r.out.split("\n").filter((l) => /not ok|expected|actual|Error/.test(l)).slice(0, 8).join("\n"));
});
test("[l21/debug-1] hidden bug 1: ভুল id-তে error নেই", () => {
  const r = testsAgainst(__dirname, "util-tests.js", {"util.js": "async function fetchTitle(id) {\n  return `task ${id}`;\n}\n\nfunction evens(list) {\n  return list.filter((n) => n % 2 === 0);\n}\n\nmodule.exports = { fetchTitle, evens };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। rejects-এর আগে await।");
});
test("[l21/debug-1] hidden bug 2: বিজোড় ফেরত দেয়", () => {
  const r = testsAgainst(__dirname, "util-tests.js", {"util.js": "async function fetchTitle(id) {\n  if (!Number.isInteger(id)) throw new TypeError(\"id সংখ্যা হবে\");\n  return `task ${id}`;\n}\n\nfunction evens(list) {\n  return list.filter((n) => n % 2 === 1);\n}\n\nmodule.exports = { fetchTitle, evens };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। আসল তালিকা দিয়ে আশা করা ফল লেখো।");
});
