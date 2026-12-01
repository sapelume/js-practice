const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/31-fix-settled] ফল: `await friendNames([1, 99, 3, 5])`", async () => {
  const m = fresh(F("friends.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/users/3": { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" }, "https://jsonplaceholder.typicode.com/users/5": reply(500, {}) }); return m.friendNames([1, 99, 3, 5]) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), {"names": ["Leanne Graham", "Clementine Bauch"], "missing": [99, 5]}, "`await friendNames([1, 99, 3, 5])` → আশা ছিল {\"names\": [\"Leanne Graham\", \"Clementine Bauch\"], \"missing\": [99, 5]}");
});
test("[l19/31-fix-settled] ফল: `await friendNames([2, 1])`", async () => {
  const m = fresh(F("friends.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/users/3": { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" }, "https://jsonplaceholder.typicode.com/users/5": reply(500, {}) }); return m.friendNames([2, 1]) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), {"names": ["Ervin Howell", "Leanne Graham"], "missing": []}, "`await friendNames([2, 1])` → আশা ছিল {\"names\": [\"Ervin Howell\", \"Leanne Graham\"], \"missing\": []}");
});
test("[l19/31-fix-settled] ফল: `await friendNames([42])`", async () => {
  const m = fresh(F("friends.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/users/3": { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" }, "https://jsonplaceholder.typicode.com/users/5": reply(500, {}) }); return m.friendNames([42]) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), {"names": [], "missing": [42]}, "`await friendNames([42])` → আশা ছিল {\"names\": [], \"missing\": [42]}");
});
