const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/05-edge-average] তোমার test ঠিক code-এ সব সবুজ (অন্তত 5টা test)", () => {
  const r = testsAgainst(__dirname, "stats-tests.js", {});
  assert.ok(r.tests >= 5, `test পাওয়া গেল ${r.tests}টা; অন্তত 5টা লেখো`);
  assert.strictEqual(r.code, 0, "ঠিক code-এ তোমার কোনো test লাল (মানে test-এর আশাটাই ভুল):\n" + r.out.split("\n").filter((l) => /not ok|expected|actual|Error/.test(l)).slice(0, 8).join("\n"));
});
test("[l21/05-edge-average] hidden bug 1: খালিতে NaN", () => {
  const r = testsAgainst(__dirname, "stats-tests.js", {"stats.js": "// ঠিক code (বদলাবে না)\nfunction average(list) {\n  for (const n of list) {\n    if (typeof n !== \"number\") throw new TypeError(\"শুধু সংখ্যা\");\n  }\n  const sum = list.reduce((s, n) => s + n, 0);\n  return Math.round((sum / list.length) * 100) / 100;\n}\n\nmodule.exports = { average };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। খালি তালিকার test?");
});
test("[l21/05-edge-average] hidden bug 2: type দেখে না", () => {
  const r = testsAgainst(__dirname, "stats-tests.js", {"stats.js": "// ঠিক code (বদলাবে না)\nfunction average(list) {\n  if (list.length === 0) throw new Error(\"খালি তালিকা\");\n  for (const n of list) {\n    if (false) throw new TypeError(\"শুধু সংখ্যা\");\n  }\n  const sum = list.reduce((s, n) => s + n, 0);\n  return Math.round((sum / list.length) * 100) / 100;\n}\n\nmodule.exports = { average };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। লেখা মেশানো তালিকা দাও।");
});
test("[l21/05-edge-average] hidden bug 3: গোল করে না", () => {
  const r = testsAgainst(__dirname, "stats-tests.js", {"stats.js": "// ঠিক code (বদলাবে না)\nfunction average(list) {\n  if (list.length === 0) throw new Error(\"খালি তালিকা\");\n  for (const n of list) {\n    if (typeof n !== \"number\") throw new TypeError(\"শুধু সংখ্যা\");\n  }\n  const sum = list.reduce((s, n) => s + n, 0);\n  return sum / list.length;\n}\n\nmodule.exports = { average };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। এমন তালিকা দাও যার গড় অসীম দশমিক (যেমন 1, 2, 2)।");
});
test("[l21/05-edge-average] hidden bug 4: এক কম দিয়ে ভাগ", () => {
  const r = testsAgainst(__dirname, "stats-tests.js", {"stats.js": "// ঠিক code (বদলাবে না)\nfunction average(list) {\n  if (list.length === 0) throw new Error(\"খালি তালিকা\");\n  for (const n of list) {\n    if (typeof n !== \"number\") throw new TypeError(\"শুধু সংখ্যা\");\n  }\n  const sum = list.reduce((s, n) => s + n, 0);\n  return Math.round((sum / (list.length - 1 || 1)) * 100) / 100;\n}\n\nmodule.exports = { average };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। সাধারণ দুই-তিনটা সংখ্যার গড় মেলাও।");
});
