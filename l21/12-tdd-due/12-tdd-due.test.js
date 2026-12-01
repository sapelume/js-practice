const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/12-tdd-due] ফল: daysLeft(\"2026-12-01\", \"2026-12-01\")", () => {
  expectCall(F("due.js"), "daysLeft", ["2026-12-01", "2026-12-01"], 0);
});
test("[l21/12-tdd-due] ফল: daysLeft(\"2026-12-02\", \"2026-11-29\")", () => {
  expectCall(F("due.js"), "daysLeft", ["2026-12-02", "2026-11-29"], 3);
});
test("[l21/12-tdd-due] ফল: daysLeft(\"2027-01-01\", \"2026-12-31\")", () => {
  expectCall(F("due.js"), "daysLeft", ["2027-01-01", "2026-12-31"], 1);
});
test("[l21/12-tdd-due] ফল: daysLeft(\"2026-11-28\", \"2026-12-01\")", () => {
  expectCall(F("due.js"), "daysLeft", ["2026-11-28", "2026-12-01"], -3);
});
test("[l21/12-tdd-due] ফল: dueLabel(\"2026-12-01\", \"2026-12-01\")", () => {
  expectCall(F("due.js"), "dueLabel", ["2026-12-01", "2026-12-01"], "আজ");
});
test("[l21/12-tdd-due] ফল: dueLabel(\"2026-12-02\", \"2026-12-01\")", () => {
  expectCall(F("due.js"), "dueLabel", ["2026-12-02", "2026-12-01"], "কাল");
});
test("[l21/12-tdd-due] ফল: dueLabel(\"2026-12-10\", \"2026-12-01\")", () => {
  expectCall(F("due.js"), "dueLabel", ["2026-12-10", "2026-12-01"], "9 দিন বাকি");
});
test("[l21/12-tdd-due] ফল: dueLabel(\"2026-11-28\", \"2026-12-01\")", () => {
  expectCall(F("due.js"), "dueLabel", ["2026-11-28", "2026-12-01"], "3 দিন দেরি");
});
test("[l21/12-tdd-due] ফল: dueLabel(\"2026-11-30\", \"2026-12-01\")", () => {
  expectCall(F("due.js"), "dueLabel", ["2026-11-30", "2026-12-01"], "1 দিন দেরি");
});
test("[l21/12-tdd-due] তোমার test ঠিক code-এ সব সবুজ (অন্তত 4টা test)", () => {
  const r = testsAgainst(__dirname, "due-tests.js", {"due.js": "function daysLeft(due, today) {\n  const ms = new Date(`${due}T00:00:00Z`) - new Date(`${today}T00:00:00Z`);\n  return Math.round(ms / 86400000);\n}\n\nfunction dueLabel(due, today) {\n  const d = daysLeft(due, today);\n  if (d < 0) return `${-d} দিন দেরি`;\n  if (d === 0) return \"আজ\";\n  if (d === 1) return \"কাল\";\n  return `${d} দিন বাকি`;\n}\n\nmodule.exports = { daysLeft, dueLabel };\n"});
  assert.ok(r.tests >= 4, `test পাওয়া গেল ${r.tests}টা; অন্তত 4টা লেখো`);
  assert.strictEqual(r.code, 0, "ঠিক code-এ তোমার কোনো test লাল (মানে test-এর আশাটাই ভুল):\n" + r.out.split("\n").filter((l) => /not ok|expected|actual|Error/.test(l)).slice(0, 8).join("\n"));
});
test("[l21/12-tdd-due] hidden bug 1: কাল চেনে না", () => {
  const r = testsAgainst(__dirname, "due-tests.js", {"due.js": "function daysLeft(due, today) {\n  const ms = new Date(`${due}T00:00:00Z`) - new Date(`${today}T00:00:00Z`);\n  return Math.round(ms / 86400000);\n}\n\nfunction dueLabel(due, today) {\n  const d = daysLeft(due, today);\n  if (d < 0) return `${-d} দিন দেরি`;\n  if (d === 0) return \"আজ\";\n  return `${d} দিন বাকি`;\n}\n\nmodule.exports = { daysLeft, dueLabel };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। এক দিন পরের due।");
});
test("[l21/12-tdd-due] hidden bug 2: দেরিতে ঋণাত্মক দেখায়", () => {
  const r = testsAgainst(__dirname, "due-tests.js", {"due.js": "function daysLeft(due, today) {\n  const ms = new Date(`${due}T00:00:00Z`) - new Date(`${today}T00:00:00Z`);\n  return Math.round(ms / 86400000);\n}\n\nfunction dueLabel(due, today) {\n  const d = daysLeft(due, today);\n  if (d < 0) return `${d} দিন দেরি`;\n  if (d === 0) return \"আজ\";\n  if (d === 1) return \"কাল\";\n  return `${d} দিন বাকি`;\n}\n\nmodule.exports = { daysLeft, dueLabel };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। আগের তারিখের due।");
});
test("[l21/12-tdd-due] hidden bug 3: মাসের সীমায় ভুল", () => {
  const r = testsAgainst(__dirname, "due-tests.js", {"due.js": "function daysLeft(due, today) {\n  const ms = new Date(`${due}T00:00:00Z`) - new Date(`${today}T00:00:00Z`);\n  return Number(due.slice(8)) - Number(today.slice(8));\n}\n\nfunction dueLabel(due, today) {\n  const d = daysLeft(due, today);\n  if (d < 0) return `${-d} দিন দেরি`;\n  if (d === 0) return \"আজ\";\n  if (d === 1) return \"কাল\";\n  return `${d} দিন বাকি`;\n}\n\nmodule.exports = { daysLeft, dueLabel };\n"});
  assert.notStrictEqual(r.code, 0, "এই ভাঙা version-এও তোমার সব test সবুজ: পোকাটা ধরা পড়েনি। মাস বা বছর পার হওয়া দুই তারিখ।");
});
