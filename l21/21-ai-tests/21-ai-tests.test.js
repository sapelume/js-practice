const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/21-ai-tests] তোমার test ঠিক code-এ সব সবুজ (অন্তত 3টা test)", () => {
  const r = testsAgainst(__dirname, "tags-tests.js", {"tags.js": "// ঠিক version (তুলনার জন্য; test এটা দিয়েই সবুজ হতে হবে)\nfunction uniqueTags(text) {\n  const tags = text.match(/#[\\p{L}\\p{M}\\p{N}_]+/gu) ?? [];\n  const seen = [];\n  for (const tag of tags) {\n    const lower = tag.toLowerCase();\n    if (!seen.includes(lower)) seen.push(lower);\n  }\n  return seen;\n}\n\nmodule.exports = { uniqueTags };\n"});
  assert.ok(r.tests >= 3, `test পাওয়া গেল ${r.tests}টা; অন্তত 3টা লেখো`);
  assert.strictEqual(r.code, 0, "ঠিক code-এ তোমার কোনো test লাল (মানে test-এর আশাটাই ভুল):\n" + r.out.split("\n").filter((l) => /not ok|expected|actual|Error/.test(l)).slice(0, 8).join("\n"));
});
test("[l21/21-ai-tests] hidden bug 1: AI-এর আসল code", () => {
  const r = testsAgainst(__dirname, "tags-tests.js", {"tags.js": "// AI লিখেছে (দেখতে ঠিক!): title থেকে #tag-গুলো, ছোট হাতে, একবার করে, যে ক্রমে এসেছে\nfunction uniqueTags(text) {\n  const tags = text.split(\" \").filter((w) => w.startsWith(\"#\"));\n  return [...new Set(tags)];\n}\n\nmodule.exports = { uniqueTags };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। বড়-ছোট হাত বা চিহ্ন লাগা tag দিয়ে দেখো।");
});
test("[l21/21-ai-tests] hidden bug 2: ছোট হাতে না করা", () => {
  const r = testsAgainst(__dirname, "tags-tests.js", {"tags.js": "// ঠিক version (তুলনার জন্য; test এটা দিয়েই সবুজ হতে হবে)\nfunction uniqueTags(text) {\n  const tags = text.match(/#[\\p{L}\\p{M}\\p{N}_]+/gu) ?? [];\n  const seen = [];\n  for (const tag of tags) {\n    const lower = tag;\n    if (!seen.includes(lower)) seen.push(lower);\n  }\n  return seen;\n}\n\nmodule.exports = { uniqueTags };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। #Work আর #work একসাথে দাও।");
});
test("[l21/21-ai-tests] hidden bug 3: দুবার রাখে", () => {
  const r = testsAgainst(__dirname, "tags-tests.js", {"tags.js": "// ঠিক version (তুলনার জন্য; test এটা দিয়েই সবুজ হতে হবে)\nfunction uniqueTags(text) {\n  const tags = text.match(/#[\\p{L}\\p{M}\\p{N}_]+/gu) ?? [];\n  const seen = [];\n  for (const tag of tags) {\n    const lower = tag.toLowerCase();\n    seen.push(lower);\n  }\n  return seen;\n}\n\nmodule.exports = { uniqueTags };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। একই tag দুবার দাও।");
});
