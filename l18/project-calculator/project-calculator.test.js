const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/project-calculator] node calc.js 12 + 5", () => {
  const r = runArgs(F("calc.js"), ["12", "+", "5"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["12 + 5 = 17"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] node calc.js 12 - 20", () => {
  const r = runArgs(F("calc.js"), ["12", "-", "20"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["12 - 20 = -8"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] node calc.js 6 x 7", () => {
  const r = runArgs(F("calc.js"), ["6", "x", "7"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["6 x 7 = 42"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] node calc.js 10 / 4", () => {
  const r = runArgs(F("calc.js"), ["10", "/", "4"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["10 / 4 = 2.5"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] node calc.js 10 / 3", () => {
  const r = runArgs(F("calc.js"), ["10", "/", "3"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["10 / 3 = 3.33"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] node calc.js -4 x 2.5", () => {
  const r = runArgs(F("calc.js"), ["-4", "x", "2.5"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["-4 x 2.5 = -10"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] node calc.js 5 / 0", () => {
  const r = runArgs(F("calc.js"), ["5", "/", "0"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "0 দিয়ে ভাগ করা যায় না", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] node calc.js 5 % 2", () => {
  const r = runArgs(F("calc.js"), ["5", "%", "2"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "অচেনা চিহ্ন: % (চলে: + - x /)", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] node calc.js abc + 1", () => {
  const r = runArgs(F("calc.js"), ["abc", "+", "1"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "\"abc\" সংখ্যা নয়", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] node calc.js 7 +", () => {
  const r = runArgs(F("calc.js"), ["7", "+"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "ব্যবহার: node calc.js <সংখ্যা> <চিহ্ন> <সংখ্যা>, যেমন node calc.js 12 + 5", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] node calc.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("calc.js"), []);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "ব্যবহার: node calc.js <সংখ্যা> <চিহ্ন> <সংখ্যা>, যেমন node calc.js 12 + 5", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] node calc.js 1 + 2 3", () => {
  const r = runArgs(F("calc.js"), ["1", "+", "2", "3"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "ব্যবহার: node calc.js <সংখ্যা> <চিহ্ন> <সংখ্যা>, যেমন node calc.js 12 + 5", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/project-calculator] code-এর নিয়ম: নিজের ValidationError class।", () => {
  assert.match(source(F("calc.js")), /class\s+ValidationError\s+extends\s+Error/, "নিজের ValidationError class।");
});
test("[l18/project-calculator] code-এর নিয়ম: ভুলের খবর console.error দিয়ে।", () => {
  assert.match(source(F("calc.js")), /console\.error/, "ভুলের খবর console.error দিয়ে।");
});
test("[l18/project-calculator] code-এর নিয়ম: ভুলে exit code 1।", () => {
  assert.match(source(F("calc.js")), /process\.exit(Code\s*=\s*1|\(1\))/, "ভুলে exit code 1।");
});
