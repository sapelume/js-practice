const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/12-promisify] ফল: `await getUserP(2)`", async () => {
  const m = fresh(F("promisify.js"));
  let v;
  try {
    v = await (async () => { return (m.getUserP(2)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), {"id": 2, "name": "করিম"}, "`await getUserP(2)` → আশা ছিল {\"id\": 2, \"name\": \"করিম\"}");
});
test("[l19/12-promisify] ফল: `await getUserP(7)` (reject)", async () => {
  const m = fresh(F("promisify.js"));
  let v;
  try {
    v = await (async () => { try { return await m.getUserP(7); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: user 7 পাওয়া যায়নি", "`await getUserP(7)` (reject) → আশা ছিল \"Error: user 7 পাওয়া যায়নি\"");
});
test("[l19/12-promisify] ফল: `await nameOrNull(1)`", async () => {
  const m = fresh(F("promisify.js"));
  let v;
  try {
    v = await (async () => { return (m.nameOrNull(1)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "রিনা", "`await nameOrNull(1)` → আশা ছিল \"রিনা\"");
});
test("[l19/12-promisify] ফল: `await nameOrNull(7)`", async () => {
  const m = fresh(F("promisify.js"));
  let v;
  try {
    v = await (async () => { return (m.nameOrNull(7)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), null, "`await nameOrNull(7)` → আশা ছিল null");
});
test("[l19/12-promisify] ফল: `getUserP(1)` একটা Promise", async () => {
  const m = fresh(F("promisify.js"));
  let v;
  try {
    v = await (async () => { return (m.getUserP(1) instanceof Promise); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), true, "`getUserP(1)` একটা Promise → আশা ছিল true");
});
