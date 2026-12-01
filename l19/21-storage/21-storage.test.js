const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/21-storage] ফল: save-এর পরে file-এর লেখা (সাজানো JSON)", async () => {
  const m = fresh(F("storage.js"));
  let v;
  try {
    v = await (async () => { const f = path.join(tempDir(), "tasks.json"); await m.saveTasks(f, [{ id: 1, title: "বাজার করা", done: false }, { id: 2, title: "রান্না", done: true }]); return fs.readFileSync(f, "utf8") })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "[\n  {\n    \"id\": 1,\n    \"title\": \"বাজার করা\",\n    \"done\": false\n  },\n  {\n    \"id\": 2,\n    \"title\": \"রান্না\",\n    \"done\": true\n  }\n]", "save-এর পরে file-এর লেখা (সাজানো JSON) → আশা ছিল \"[\\n  {\\n    \\\"id\\\": 1,\\n    \\\"title\\\": \\\"বাজার করা\\\",\\n    \\\"done\\\": false\\n  },\\n  {\\n    \\\"id\\\": 2,\\n    \\\"title\\\": \\\"রান্না\\\",\\n    \\\"done\\\": true\\n  }\\n]\"");
});
test("[l19/21-storage] ফল: save, তারপর load", async () => {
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
test("[l19/21-storage] ফল: নেই এমন file load", async () => {
  const m = fresh(F("storage.js"));
  let v;
  try {
    v = await (async () => { return (m.loadTasks(path.join(tempDir(), "নেই.json"))); })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [], "নেই এমন file load → আশা ছিল []");
});
test("[l19/21-storage] ফল: ভাঙা JSON: কোন error উপরে আসে", async () => {
  const m = fresh(F("storage.js"));
  let v;
  try {
    v = await (async () => { const f = path.join(tempDir(), "bad.json"); fs.writeFileSync(f, "[{ ভাঙা"); try { await m.loadTasks(f); return "error হয়নি"; } catch (e) { return e.name; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "SyntaxError", "ভাঙা JSON: কোন error উপরে আসে → আশা ছিল \"SyntaxError\"");
});
