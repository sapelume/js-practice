const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/10-fix-then] ফল: `await orderTotal(1)`", async () => {
  const m = fresh(F("chain.js"));
  let v;
  try {
    v = await (async () => { return (m.orderTotal(1)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 280, "`await orderTotal(1)` → আশা ছিল 280");
});
test("[l19/10-fix-then] ফল: `await orderTotal(2)`", async () => {
  const m = fresh(F("chain.js"));
  let v;
  try {
    v = await (async () => { return (m.orderTotal(2)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 0, "`await orderTotal(2)` → আশা ছিল 0");
});
test("[l19/10-fix-then] ফল: `await orderTotal(9)`", async () => {
  const m = fresh(F("chain.js"));
  let v;
  try {
    v = await (async () => { return (m.orderTotal(9)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "ভুল: user 9 পাওয়া যায়নি", "`await orderTotal(9)` → আশা ছিল \"ভুল: user 9 পাওয়া যায়নি\"");
});
