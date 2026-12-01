const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/independent] ফল: `await backupUsers([1, 99, 3], f)`", async () => {
  const m = fresh(F("backup.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/users/3": { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" }, "https://jsonplaceholder.typicode.com/users/5": reply(500, {}) }); const f = path.join(tempDir(), "b.json"); return m.backupUsers([1, 99, 3], f) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), {"saved": 2, "failed": [99]}, "`await backupUsers([1, 99, 3], f)` → আশা ছিল {\"saved\": 2, \"failed\": [99]}");
});
test("[l19/independent] ফল: file-এ কী লেখা হলো", async () => {
  const m = fresh(F("backup.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/users/3": { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" }, "https://jsonplaceholder.typicode.com/users/5": reply(500, {}) }); const f = path.join(tempDir(), "b.json"); await m.backupUsers([2, 1], f); return JSON.parse(fs.readFileSync(f, "utf8")) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [{"id": 2, "name": "Ervin Howell", "email": "Shanna@melissa.tv"}, {"id": 1, "name": "Leanne Graham", "email": "Sincere@april.biz"}], "file-এ কী লেখা হলো → আশা ছিল [{\"id\": 2, \"name\": \"Ervin Howell\", \"email\": \"Shanna@melissa.tv\"}, {\"id\": 1, \"name\": \"Leanne Graham\", \"email\": \"Sincere@april.biz\"}]");
});
test("[l19/independent] ফল: file সাজানো (null, 2)", async () => {
  const m = fresh(F("backup.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/users/3": { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" }, "https://jsonplaceholder.typicode.com/users/5": reply(500, {}) }); const f = path.join(tempDir(), "b.json"); await m.backupUsers([2], f); return fs.readFileSync(f, "utf8").includes("\n  ") })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), true, "file সাজানো (null, 2) → আশা ছিল true");
});
test("[l19/independent] ফল: কেউ না এলে: message, আর file আগের মতো", async () => {
  const m = fresh(F("backup.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/users/3": { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" }, "https://jsonplaceholder.typicode.com/users/5": reply(500, {}) }); const f = path.join(tempDir(), "b.json"); fs.writeFileSync(f, "পুরোনো"); let msg; try { await m.backupUsers([98, 99], f); } catch (e) { msg = e.message; } return [msg, fs.readFileSync(f, "utf8")] })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["একজনকেও পাওয়া যায়নি, file বদলাইনি", "পুরোনো"], "কেউ না এলে: message, আর file আগের মতো → আশা ছিল [\"একজনকেও পাওয়া যায়নি, file বদলাইনি\", \"পুরোনো\"]");
});
