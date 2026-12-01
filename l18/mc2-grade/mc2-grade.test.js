const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/mc2-grade] node grade.js 85", () => {
  const r = runArgs(F("grade.js"), ["85"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["A+"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/mc2-grade] node grade.js 80", () => {
  const r = runArgs(F("grade.js"), ["80"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["A+"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/mc2-grade] node grade.js 72.5", () => {
  const r = runArgs(F("grade.js"), ["72.5"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["A"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/mc2-grade] node grade.js 33", () => {
  const r = runArgs(F("grade.js"), ["33"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["D"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/mc2-grade] node grade.js 32", () => {
  const r = runArgs(F("grade.js"), ["32"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["F"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/mc2-grade] node grade.js 0", () => {
  const r = runArgs(F("grade.js"), ["0"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["F"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/mc2-grade] node grade.js 100", () => {
  const r = runArgs(F("grade.js"), ["100"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["A+"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/mc2-grade] node grade.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("grade.js"), []);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "ব্যবহার: node grade.js <নম্বর>", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/mc2-grade] node grade.js 120", () => {
  const r = runArgs(F("grade.js"), ["120"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "নম্বর হতে হবে 0 থেকে 100-এর মধ্যে, পেলাম 120", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/mc2-grade] node grade.js -1", () => {
  const r = runArgs(F("grade.js"), ["-1"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "নম্বর হতে হবে 0 থেকে 100-এর মধ্যে, পেলাম -1", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/mc2-grade] node grade.js আশি", () => {
  const r = runArgs(F("grade.js"), ["আশি"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "নম্বর হতে হবে 0 থেকে 100-এর মধ্যে, পেলাম আশি", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
