const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/30-all] ফল: নাম, id-এর ক্রমে", async () => {
  const m = fresh(F("many.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": reply(200, { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, 150), "https://jsonplaceholder.typicode.com/users/2": reply(200, { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, 150), "https://jsonplaceholder.typicode.com/users/3": reply(200, { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" }, 150) }); return (await m.getUsers([3, 1, 2])).map((u) => u.name) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["Clementine Bauch", "Leanne Graham", "Ervin Howell"], "নাম, id-এর ক্রমে → আশা ছিল [\"Clementine Bauch\", \"Leanne Graham\", \"Ervin Howell\"]");
});
test("[l19/30-all] ফল: তিনটা 150 ms-এর অনুরোধ, 400 ms-এর কম", async () => {
  const m = fresh(F("many.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": reply(200, { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, 150), "https://jsonplaceholder.typicode.com/users/2": reply(200, { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, 150), "https://jsonplaceholder.typicode.com/users/3": reply(200, { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" }, 150) }); const t = Date.now(); await m.getUsers([1, 2, 3]); return Date.now() - t < 400 })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), true, "তিনটা 150 ms-এর অনুরোধ, 400 ms-এর কম → আশা ছিল true");
});
test("[l19/30-all] ফল: `await getUsers([])`", async () => {
  const m = fresh(F("many.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": reply(200, { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, 150), "https://jsonplaceholder.typicode.com/users/2": reply(200, { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, 150), "https://jsonplaceholder.typicode.com/users/3": reply(200, { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" }, 150) }); return m.getUsers([]) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [], "`await getUsers([])` → আশা ছিল []");
});
test("[l19/30-all] ফল: একটা না থাকলে Promise.all পুরোটা ব্যর্থ", async () => {
  const m = fresh(F("many.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": reply(200, { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, 150), "https://jsonplaceholder.typicode.com/users/2": reply(200, { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, 150), "https://jsonplaceholder.typicode.com/users/3": reply(200, { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net" }, 150) }); try { return await m.getUsers([1, 99]); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: HTTP 404", "একটা না থাকলে Promise.all পুরোটা ব্যর্থ → আশা ছিল \"Error: HTTP 404\"");
});
