const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/independent] ফল: subscriptionPrice(22, 2)", () => {
  expectCall(F("subscription.js"), "subscriptionPrice", [22, 2], 475200, { mustNotLog: true });
});
test("[l13/independent] ফল: subscriptionPrice(10, 1)", () => {
  expectCall(F("subscription.js"), "subscriptionPrice", [10, 1], 120000, { mustNotLog: true });
});
test("[l13/independent] ফল: subscriptionPrice(20, 3)", () => {
  expectCall(F("subscription.js"), "subscriptionPrice", [20, 3], 612000, { mustNotLog: true });
});
test("[l13/independent] ফল: subscriptionPrice(19, 3)", () => {
  expectCall(F("subscription.js"), "subscriptionPrice", [19, 3], 649800, { mustNotLog: true });
});
test("[l13/independent] ফল: subscriptionPrice(31, 1)", () => {
  expectCall(F("subscription.js"), "subscriptionPrice", [31, 1], 334800, { mustNotLog: true });
});
test("[l13/independent] ফল: subscriptionPrice(0, 2)", () => {
  expectCall(F("subscription.js"), "subscriptionPrice", [0, 2], null, { mustNotLog: true });
});
test("[l13/independent] ফল: subscriptionPrice(32, 1)", () => {
  expectCall(F("subscription.js"), "subscriptionPrice", [32, 1], null, { mustNotLog: true });
});
test("[l13/independent] ফল: subscriptionPrice(5, 0)", () => {
  expectCall(F("subscription.js"), "subscriptionPrice", [5, 0], null, { mustNotLog: true });
});
test("[l13/independent] ফল: subscriptionPrice(2.5, 1)", () => {
  expectCall(F("subscription.js"), "subscriptionPrice", [2.5, 1], null, { mustNotLog: true });
});
test("[l13/independent] ফল: discountPercent(22, 2)", () => {
  expectCall(F("subscription.js"), "discountPercent", [22, 2], 10, { mustNotLog: true });
});
test("[l13/independent] ফল: discountPercent(10, 1)", () => {
  expectCall(F("subscription.js"), "discountPercent", [10, 1], 0, { mustNotLog: true });
});
test("[l13/independent] ফল: discountPercent(20, 3)", () => {
  expectCall(F("subscription.js"), "discountPercent", [20, 3], 15, { mustNotLog: true });
});
test("[l13/independent] ফল: discountPercent(19, 3)", () => {
  expectCall(F("subscription.js"), "discountPercent", [19, 3], 5, { mustNotLog: true });
});
test("[l13/independent] ফল: invoice generator দ্বিতীয়বার", () => {
  assert.strictEqual(evalIn(F("subscription.js"), "(() => { const n = makeInvoiceNumber(); n(); return n(); })()").value, "INV-2", "`(() => { const n = makeInvoiceNumber(); n(); return n(); })()` → আশা ছিল \"INV-2\"");
});
test("[l13/independent] ফল: দুটো generator আলাদা", () => {
  assert.strictEqual(evalIn(F("subscription.js"), "(() => { const a = makeInvoiceNumber(); const b = makeInvoiceNumber(); a(); a(); return b(); })()").value, "INV-1", "`(() => { const a = makeInvoiceNumber(); const b = makeInvoiceNumber(); a(); a(); return b(); })()` → আশা ছিল \"INV-1\"");
});
test("[l13/independent] ঠিক উত্তর: days=22, boxesPerDay=2", () => {
  expectLines(F("subscription.js"), ["INV-1: 22 দিন × 2 বক্স", "ছাড়: 10%", "মোট: 4752.00 টাকা"], {"days": 22, "boxesPerDay": 2});
});
test("[l13/independent] ঠিক উত্তর: days=10, boxesPerDay=1", () => {
  expectLines(F("subscription.js"), ["INV-1: 10 দিন × 1 বক্স", "ছাড়: 0%", "মোট: 1200.00 টাকা"], {"days": 10, "boxesPerDay": 1});
});
test("[l13/independent] ঠিক উত্তর: days=20, boxesPerDay=3", () => {
  expectLines(F("subscription.js"), ["INV-1: 20 দিন × 3 বক্স", "ছাড়: 15%", "মোট: 6120.00 টাকা"], {"days": 20, "boxesPerDay": 3});
});
test("[l13/independent] ঠিক উত্তর: days=40, boxesPerDay=1", () => {
  expectLines(F("subscription.js"), ["ভুল তথ্য: দিন 1–31, বক্স অন্তত 1"], {"days": 40, "boxesPerDay": 1});
});
