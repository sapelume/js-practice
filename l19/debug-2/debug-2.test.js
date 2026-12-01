const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/debug-2] ফল: save-এর পরে file-এ কয় লাইন", async () => {
  const m = fresh(F("store.js"));
  let v;
  try {
    v = await (async () => { const f = path.join(tempDir(), "t.json"); await m.save(f, [{ id: 1, title: "বাজার করা", done: false }, { id: 2, title: "রান্না", done: true }]); return fs.readFileSync(f, "utf8").split("\n").length })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 12, "save-এর পরে file-এ কয় লাইন → আশা ছিল 12");
});
test("[l19/debug-2] ফল: নেই এমন file load", async () => {
  const m = fresh(F("store.js"));
  let v;
  try {
    v = await (async () => { return (m.load(path.join(tempDir(), "নেই.json"))); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [], "নেই এমন file load → আশা ছিল []");
});
test("[l19/debug-2] ফল: save-এর পরে count", async () => {
  const m = fresh(F("store.js"));
  let v;
  try {
    v = await (async () => { const f = path.join(tempDir(), "t.json"); await m.save(f, [{ id: 1, title: "বাজার করা", done: false }, { id: 2, title: "রান্না", done: true }]); return m.count(f) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 2, "save-এর পরে count → আশা ছিল 2");
});
