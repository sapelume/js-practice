const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/08-boundaries] তোমার test ঠিক code-এ সব সবুজ (অন্তত 3টা test)", () => {
  const r = testsAgainst(__dirname, "grade-tests.js", {});
  assert.ok(r.tests >= 3, `test পাওয়া গেল ${r.tests}টা; অন্তত 3টা লেখো`);
  assert.strictEqual(r.code, 0, "ঠিক code-এ তোমার কোনো test লাল (মানে test-এর আশাটাই ভুল):\n" + r.out.split("\n").filter((l) => /not ok|expected|actual|Error/.test(l)).slice(0, 8).join("\n"));
});
test("[l21/08-boundaries] hidden bug 1: 80-এ A+ নয়", () => {
  const r = testsAgainst(__dirname, "grade-tests.js", {"grade.js": "// ঠিক code (বদলাবে না)\nfunction grade(marks) {\n  if (typeof marks !== \"number\" || marks < 0 || marks > 100) throw new RangeError(\"নম্বর 0 থেকে 100\");\n  if (marks > 80) return \"A+\";\n  if (marks >= 70) return \"A\";\n  if (marks >= 60) return \"A-\";\n  if (marks >= 50) return \"B\";\n  if (marks >= 40) return \"C\";\n  if (marks >= 33) return \"D\";\n  return \"F\";\n}\n\nmodule.exports = { grade };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। 80 ঠিক সীমানায়।");
});
test("[l21/08-boundaries] hidden bug 2: 33-এ ফেল", () => {
  const r = testsAgainst(__dirname, "grade-tests.js", {"grade.js": "// ঠিক code (বদলাবে না)\nfunction grade(marks) {\n  if (typeof marks !== \"number\" || marks < 0 || marks > 100) throw new RangeError(\"নম্বর 0 থেকে 100\");\n  if (marks >= 80) return \"A+\";\n  if (marks >= 70) return \"A\";\n  if (marks >= 60) return \"A-\";\n  if (marks >= 50) return \"B\";\n  if (marks >= 40) return \"C\";\n  if (marks > 33) return \"D\";\n  return \"F\";\n}\n\nmodule.exports = { grade };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। 33 দাও।");
});
test("[l21/08-boundaries] hidden bug 3: 100 মানে না", () => {
  const r = testsAgainst(__dirname, "grade-tests.js", {"grade.js": "// ঠিক code (বদলাবে না)\nfunction grade(marks) {\n  if (typeof marks !== \"number\" || marks < 0 || marks >= 100) throw new RangeError(\"নম্বর 0 থেকে 100\");\n  if (marks >= 80) return \"A+\";\n  if (marks >= 70) return \"A\";\n  if (marks >= 60) return \"A-\";\n  if (marks >= 50) return \"B\";\n  if (marks >= 40) return \"C\";\n  if (marks >= 33) return \"D\";\n  return \"F\";\n}\n\nmodule.exports = { grade };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। 100 দাও।");
});
test("[l21/08-boundaries] hidden bug 4: ঋণাত্মক মেনে নেয়", () => {
  const r = testsAgainst(__dirname, "grade-tests.js", {"grade.js": "// ঠিক code (বদলাবে না)\nfunction grade(marks) {\n  if (typeof marks !== \"number\" || marks > 100) throw new RangeError(\"নম্বর 0 থেকে 100\");\n  if (marks >= 80) return \"A+\";\n  if (marks >= 70) return \"A\";\n  if (marks >= 60) return \"A-\";\n  if (marks >= 50) return \"B\";\n  if (marks >= 40) return \"C\";\n  if (marks >= 33) return \"D\";\n  return \"F\";\n}\n\nmodule.exports = { grade };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। -1 দাও।");
});
test("[l21/08-boundaries] hidden bug 5: লেখা মেনে নেয়", () => {
  const r = testsAgainst(__dirname, "grade-tests.js", {"grade.js": "// ঠিক code (বদলাবে না)\nfunction grade(marks) {\n  if (marks < 0 || marks > 100) throw new RangeError(\"নম্বর 0 থেকে 100\");\n  if (marks >= 80) return \"A+\";\n  if (marks >= 70) return \"A\";\n  if (marks >= 60) return \"A-\";\n  if (marks >= 50) return \"B\";\n  if (marks >= 40) return \"C\";\n  if (marks >= 33) return \"D\";\n  return \"F\";\n}\n\nmodule.exports = { grade };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। \"80\" দাও।");
});
