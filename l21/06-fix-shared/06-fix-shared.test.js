const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/06-fix-shared] তোমার test ঠিক code-এ সব সবুজ (অন্তত 3টা test)", () => {
  const r = testsAgainst(__dirname, "list-tests.js", {});
  assert.ok(r.tests >= 3, `test পাওয়া গেল ${r.tests}টা; অন্তত 3টা লেখো`);
  assert.strictEqual(r.code, 0, "ঠিক code-এ তোমার কোনো test লাল (মানে test-এর আশাটাই ভুল):\n" + r.out.split("\n").filter((l) => /not ok|expected|actual|Error/.test(l)).slice(0, 8).join("\n"));
});
test("[l21/06-fix-shared] hidden bug 1: remove কিছুই মোছে না", () => {
  const r = testsAgainst(__dirname, "list-tests.js", {"list.js": "// ঠিক code (বদলাবে না)\nclass TaskList {\n  #tasks = [];\n\n  add(title) {\n    this.#tasks.push(title);\n    return this.#tasks.length;\n  }\n\n  remove(title) {\n    \n  }\n\n  count() {\n    return this.#tasks.length;\n  }\n}\n\nmodule.exports = { TaskList };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। remove-এর পরে গোনো।");
});
test("[l21/06-fix-shared] hidden bug 2: count সবসময় 1 বেশি", () => {
  const r = testsAgainst(__dirname, "list-tests.js", {"list.js": "// ঠিক code (বদলাবে না)\nclass TaskList {\n  #tasks = [];\n\n  add(title) {\n    this.#tasks.push(title);\n    return this.#tasks.length;\n  }\n\n  remove(title) {\n    this.#tasks = this.#tasks.filter((t) => t !== title);\n  }\n\n  count() {\n    return this.#tasks.length + 1;\n  }\n}\n\nmodule.exports = { TaskList };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। নতুন তালিকার count?");
});
