const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/18-fix-try-await] ফল: `await loadName(2)`", async () => {
  const m = fresh(F("load.js"));
  let v;
  try {
    v = await (async () => { return (m.loadName(2)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "করিম", "`await loadName(2)` → আশা ছিল \"করিম\"");
});
test("[l19/18-fix-try-await] ফল: `await loadName(9)`", async () => {
  const m = fresh(F("load.js"));
  let v;
  try {
    v = await (async () => { try { return await m.loadName(9); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "অজানা", "`await loadName(9)` → আশা ছিল \"অজানা\"");
});
test("[l19/18-fix-try-await] ফল: `await loadName(0)` (অচেনা error)", async () => {
  const m = fresh(F("load.js"));
  let v;
  try {
    v = await (async () => { try { return await m.loadName(0); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: database-এর সাথে যোগাযোগ নেই", "`await loadName(0)` (অচেনা error) → আশা ছিল \"Error: database-এর সাথে যোগাযোগ নেই\"");
});
