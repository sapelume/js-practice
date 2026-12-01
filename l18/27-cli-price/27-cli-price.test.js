const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/27-cli-price] node price.js 3 120", () => {
  const r = runArgs(F("price.js"), ["3", "120"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["মোট: 360 টাকা"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/27-cli-price] node price.js 12 12.5", () => {
  const r = runArgs(F("price.js"), ["12", "12.5"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["মোট: 150 টাকা"], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 0, "exit code 0 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/27-cli-price] node price.js 3", () => {
  const r = runArgs(F("price.js"), ["3"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "ব্যবহার: node price.js <পরিমাণ> <দাম>", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/27-cli-price] node price.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("price.js"), []);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "ব্যবহার: node price.js <পরিমাণ> <দাম>", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/27-cli-price] node price.js abc 120", () => {
  const r = runArgs(F("price.js"), ["abc", "120"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম abc", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/27-cli-price] node price.js 2.5 10", () => {
  const r = runArgs(F("price.js"), ["2.5", "10"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম 2.5", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/27-cli-price] node price.js 3 -5", () => {
  const r = runArgs(F("price.js"), ["3", "-5"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম -5", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/27-cli-price] node price.js 3 দাম", () => {
  const r = runArgs(F("price.js"), ["3", "দাম"]);
  assert.ok(!/\n\s+at /.test(r.err), "program ভেঙে পড়েছে (stack trace এসেছে); চেনা ভুল catch করে console.error দিয়ে দেখাও:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, [], "stdout (console.log) মেলেনি");
  const firstErr = r.err.split("\n").map((l) => l.trim()).filter(Boolean)[0] ?? "";
  assert.strictEqual(firstErr, "দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম দাম", "stderr (console.error)-এর লেখা মেলেনি");
  assert.strictEqual(r.code, 1, "exit code 1 হওয়ার কথা" + `, এসেছে ${r.code}`);
});
test("[l18/27-cli-price] code-এর নিয়ম: ভুলের খবর console.error দিয়ে।", () => {
  assert.match(source(F("price.js")), /console\.error/, "ভুলের খবর console.error দিয়ে।");
});
