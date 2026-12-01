const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/debug-1] ফল: `await totalBill(1)`", async () => {
  const m = fresh(F("bills.js"));
  let v;
  try {
    v = await (async () => { return (m.totalBill(1)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 280, "`await totalBill(1)` → আশা ছিল 280");
});
test("[l19/debug-1] ফল: `await allNames([2, 1])`", async () => {
  const m = fresh(F("bills.js"));
  let v;
  try {
    v = await (async () => { return (m.allNames([2, 1])); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["করিম", "রিনা"], "`await allNames([2, 1])` → আশা ছিল [\"করিম\", \"রিনা\"]");
});
test("[l19/debug-1] ফল: `await safeTotal(9)`", async () => {
  const m = fresh(F("bills.js"));
  let v;
  try {
    v = await (async () => { return (m.safeTotal(9)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 0, "`await safeTotal(9)` → আশা ছিল 0");
});
test("[l19/debug-1] ফল: `await safeTotal(1)`", async () => {
  const m = fresh(F("bills.js"));
  let v;
  try {
    v = await (async () => { return (m.safeTotal(1)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 280, "`await safeTotal(1)` → আশা ছিল 280");
});
