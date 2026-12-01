const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/mc1-countdown] ফল: `countdown(3, 20, log)`: [ফেরত, log]", async () => {
  const m = fresh(F("countdown.js"));
  let v;
  try {
    v = await (async () => { const log = []; const n = await m.countdown(3, 20, log); return [n, log] })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [4, [3, 2, 1, "শুরু!"]], "`countdown(3, 20, log)`: [ফেরত, log] → আশা ছিল [4, [3, 2, 1, \"শুরু!\"]]");
});
test("[l19/mc1-countdown] ফল: 3 × 60 ms অপেক্ষা হয়েছে", async () => {
  const m = fresh(F("countdown.js"));
  let v;
  try {
    v = await (async () => { const log = []; const t = Date.now(); await m.countdown(3, 60, log); return Date.now() - t >= 160 })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), true, "3 × 60 ms অপেক্ষা হয়েছে → আশা ছিল true");
});
test("[l19/mc1-countdown] ফল: ডাকার সাথে সাথে log-এ কী (await-এর আগে)", async () => {
  const m = fresh(F("countdown.js"));
  let v;
  try {
    v = await (async () => { const log = []; const p = m.countdown(2, 30, log); const early = [...log]; await p; return early })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [2], "ডাকার সাথে সাথে log-এ কী (await-এর আগে) → আশা ছিল [2]");
});
test("[l19/mc1-countdown] ফল: `countdown(0, …)`", async () => {
  const m = fresh(F("countdown.js"));
  let v;
  try {
    v = await (async () => { const log = []; return m.countdown(0, 10, log) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 1, "`countdown(0, …)` → আশা ছিল 1");
});
