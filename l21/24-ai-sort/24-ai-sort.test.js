const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/24-ai-sort] তোমার test ঠিক code-এ সব সবুজ (অন্তত 2টা test)", () => {
  const r = testsAgainst(__dirname, "sort-tests.js", {"sort.js": "// ঠিক version\nconst RANK = { high: 0, medium: 1, low: 2 };\n\nfunction sortTasks(tasks) {\n  return tasks.toSorted((a, b) => RANK[a.priority] - RANK[b.priority] || a.id - b.id);\n}\n\nmodule.exports = { sortTasks };\n"});
  assert.ok(r.tests >= 2, `test পাওয়া গেল ${r.tests}টা; অন্তত 2টা লেখো`);
  assert.strictEqual(r.code, 0, "ঠিক code-এ তোমার কোনো test লাল (মানে test-এর আশাটাই ভুল):\n" + r.out.split("\n").filter((l) => /not ok|expected|actual|Error/.test(l)).slice(0, 8).join("\n"));
});
test("[l21/24-ai-sort] hidden bug 1: AI-এর আসল code", () => {
  const r = testsAgainst(__dirname, "sort-tests.js", {"sort.js": "// AI লিখেছে: জরুরি আগে (high, medium, low), একই priority-তে ছোট id আগে; আসল তালিকা বদলাবে না\nfunction sortTasks(tasks) {\n  return tasks.sort((a, b) => (a.priority > b.priority ? 1 : -1));\n}\n\nmodule.exports = { sortTasks };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। বর্ণমালার ক্রমে \"high\" < \"low\" < \"medium\"!");
});
test("[l21/24-ai-sort] hidden bug 2: আসল তালিকা বদলায়", () => {
  const r = testsAgainst(__dirname, "sort-tests.js", {"sort.js": "// ঠিক version\nconst RANK = { high: 0, medium: 1, low: 2 };\n\nfunction sortTasks(tasks) {\n  return tasks.sort((a, b) => RANK[a.priority] - RANK[b.priority] || a.id - b.id);\n}\n\nmodule.exports = { sortTasks };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। sort-এর পরে আসল তালিকাটা দেখো।");
});
test("[l21/24-ai-sort] hidden bug 3: একই priority-তে id-এর ক্রম নেই", () => {
  const r = testsAgainst(__dirname, "sort-tests.js", {"sort.js": "// ঠিক version\nconst RANK = { high: 0, medium: 1, low: 2 };\n\nfunction sortTasks(tasks) {\n  return tasks.toSorted((a, b) => RANK[a.priority] - RANK[b.priority] || b.id - a.id);\n}\n\nmodule.exports = { sortTasks };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। একই priority-র দুটো task দাও।");
});
