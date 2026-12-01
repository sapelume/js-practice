const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/09-wait] ফল: `await wait(120)` অন্তত 100 ms নেয়", async () => {
  const m = fresh(F("wait.js"));
  let v;
  try {
    v = await (async () => { const t = Date.now(); await m.wait(120); return Date.now() - t >= 100 })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), true, "`await wait(120)` অন্তত 100 ms নেয় → আশা ছিল true");
});
test("[l19/09-wait] ফল: `await later(\"চা\", 50)`", async () => {
  const m = fresh(F("wait.js"));
  let v;
  try {
    v = await (async () => { return (m.later("চা", 50)); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "চা", "`await later(\"চা\", 50)` → আশা ছিল \"চা\"");
});
test("[l19/09-wait] ফল: `wait(10)` একটা Promise", async () => {
  const m = fresh(F("wait.js"));
  let v;
  try {
    v = await (async () => { return (m.wait(10) instanceof Promise); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), true, "`wait(10)` একটা Promise → আশা ছিল true");
});
test("[l19/09-wait] ফল: `then` পরে চলে: ক্রম", async () => {
  const m = fresh(F("wait.js"));
  let v;
  try {
    v = await (async () => { const out = []; m.later("দুই", 80).then((v) => out.push(v)); out.push("এক"); await m.wait(120); return out })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["এক", "দুই"], "`then` পরে চলে: ক্রম → আশা ছিল [\"এক\", \"দুই\"]");
});
