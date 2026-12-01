const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/24-log] ফল: দুবার addLog-এর পরে file", async () => {
  const m = fresh(F("log.js"));
  let v;
  try {
    v = await (async () => { const f = path.join(tempDir(), "log.txt"); await m.addLog(f, "2026-12-01", "বাজার"); await m.addLog(f, "2026-12-02", "রান্না"); return fs.readFileSync(f, "utf8") })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "2026-12-01 বাজার\n2026-12-02 রান্না\n", "দুবার addLog-এর পরে file → আশা ছিল \"2026-12-01 বাজার\\n2026-12-02 রান্না\\n\"");
});
test("[l19/24-log] ফল: readLog", async () => {
  const m = fresh(F("log.js"));
  let v;
  try {
    v = await (async () => { const f = path.join(tempDir(), "log.txt"); await m.addLog(f, "2026-12-01", "ক"); await m.addLog(f, "2026-12-01", "খ"); return m.readLog(f) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["2026-12-01 ক", "2026-12-01 খ"], "readLog → আশা ছিল [\"2026-12-01 ক\", \"2026-12-01 খ\"]");
});
test("[l19/24-log] ফল: নেই এমন file-এ readLog", async () => {
  const m = fresh(F("log.js"));
  let v;
  try {
    v = await (async () => { return (m.readLog(path.join(tempDir(), "নেই.txt"))); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [], "নেই এমন file-এ readLog → আশা ছিল []");
});
test("[l19/24-log] ফল: lastLog", async () => {
  const m = fresh(F("log.js"));
  let v;
  try {
    v = await (async () => { const f = path.join(tempDir(), "log.txt"); await m.addLog(f, "1", "প্রথম"); await m.addLog(f, "2", "শেষ"); return m.lastLog(f) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "2 শেষ", "lastLog → আশা ছিল \"2 শেষ\"");
});
test("[l19/24-log] ফল: নেই এমন file-এ lastLog", async () => {
  const m = fresh(F("log.js"));
  let v;
  try {
    v = await (async () => { return (m.lastLog(path.join(tempDir(), "নেই.txt"))); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), null, "নেই এমন file-এ lastLog → আশা ছিল null");
});
