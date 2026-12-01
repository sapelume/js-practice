const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/debug-3] node sell.js চাল 5", () => {
  const r = runArgs(F("sell.js"), ["চাল", "5"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["বিক্রি হলো, বাকি 15"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/debug-3] node sell.js ডাল 5", () => {
  const r = runArgs(F("sell.js"), ["ডাল", "5"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["বিক্রি হলো, বাকি 0"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/debug-3] node sell.js ডাল 9", () => {
  const r = runArgs(F("sell.js"), ["ডাল", "9"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "মজুদ কম: ডাল বাকি 5", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/debug-3] node sell.js তেল 1", () => {
  const r = runArgs(F("sell.js"), ["তেল", "1"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "তেল মজুদে নেই", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/debug-3] node sell.js চাল abc", () => {
  const r = runArgs(F("sell.js"), ["চাল", "abc"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম abc", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/debug-3] node sell.js চাল 0", () => {
  const r = runArgs(F("sell.js"), ["চাল", "0"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম 0", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/debug-3] code-এর নিয়ম: ভুলের খবর console.error দিয়ে।", () => {
  assert.match(source(F("sell.js")), /console\.error/, "ভুলের খবর console.error দিয়ে।");
});
