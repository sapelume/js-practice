const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/17-safe-user] ফল: `await safeName(1)`", async () => {
  const m = fresh(F("safe.js"));
  let v;
  try {
    v = await (async () => { return (m.safeName(1)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "রিনা", "`await safeName(1)` → আশা ছিল \"রিনা\"");
});
test("[l19/17-safe-user] ফল: `await safeName(9)`", async () => {
  const m = fresh(F("safe.js"));
  let v;
  try {
    v = await (async () => { return (m.safeName(9)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), null, "`await safeName(9)` → আশা ছিল null");
});
test("[l19/17-safe-user] ফল: `await safeName(0)` (অচেনা error উপরে যায়)", async () => {
  const m = fresh(F("safe.js"));
  let v;
  try {
    v = await (async () => { try { return await m.safeName(0); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: database-এর সাথে যোগাযোগ নেই", "`await safeName(0)` (অচেনা error উপরে যায়) → আশা ছিল \"Error: database-এর সাথে যোগাযোগ নেই\"");
});
