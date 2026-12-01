const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/22-fix-broken] ফল: save, তারপর load", async () => {
  const m = fresh(F("storage.js"));
  let v;
  try {
    v = await (async () => { const f = path.join(tempDir(), "tasks.json"); await m.saveTasks(f, [{ id: 1, title: "বাজার করা", done: false }, { id: 2, title: "রান্না", done: true }]); return m.loadTasks(f) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [{"id": 1, "title": "বাজার করা", "done": false}, {"id": 2, "title": "রান্না", "done": true}], "save, তারপর load → আশা ছিল [{\"id\": 1, \"title\": \"বাজার করা\", \"done\": false}, {\"id\": 2, \"title\": \"রান্না\", \"done\": true}]");
});
test("[l19/22-fix-broken] ফল: নেই এমন file", async () => {
  const m = fresh(F("storage.js"));
  let v;
  try {
    v = await (async () => { return (m.loadTasks(path.join(tempDir(), "নেই.json"))); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [], "নেই এমন file → আশা ছিল []");
});
test("[l19/22-fix-broken] ফল: ভাঙা JSON", async () => {
  const m = fresh(F("storage.js"));
  let v;
  try {
    v = await (async () => { try { return await (async () => { const f = path.join(tempDir(), "tasks.json"); fs.writeFileSync(f, "[{ ভাঙা"); return m.loadTasks(f); })(); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: tasks.json ভাঙা: হাতে খুলে ঠিক করো", "ভাঙা JSON → আশা ছিল \"Error: tasks.json ভাঙা: হাতে খুলে ঠিক করো\"");
});
