const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/14-fix-await] ফল: `await summary(1)`", async () => {
  const m = fresh(F("summary.js"));
  let v;
  try {
    v = await (async () => { return (m.summary(1)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "রিনা: 2টা order", "`await summary(1)` → আশা ছিল \"রিনা: 2টা order\"");
});
test("[l19/14-fix-await] ফল: `await summary(2)`", async () => {
  const m = fresh(F("summary.js"));
  let v;
  try {
    v = await (async () => { return (m.summary(2)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "করিম: 0টা order", "`await summary(2)` → আশা ছিল \"করিম: 0টা order\"");
});
test("[l19/14-fix-await] ফল: `await names([1, 2])`", async () => {
  const m = fresh(F("summary.js"));
  let v;
  try {
    v = await (async () => { return (m.names([1, 2])); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["রিনা", "করিম"], "`await names([1, 2])` → আশা ছিল [\"রিনা\", \"করিম\"]");
});
test("[l19/14-fix-await] ফল: `await names([])`", async () => {
  const m = fresh(F("summary.js"));
  let v;
  try {
    v = await (async () => { return (m.names([])); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [], "`await names([])` → আশা ছিল []");
});
