const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/33-dashboard] ফল: `await dashboard([1, 2, 9])`", async () => {
  const m = fresh(F("dashboard.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/posts?userId=1": [{ id: 1 }, { id: 2 }, { id: 3 }], "https://jsonplaceholder.typicode.com/posts?userId=2": [{ id: 11 }] }); return m.dashboard([1, 2, 9]) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), {"ok": [{"name": "Leanne Graham", "posts": 3}, {"name": "Ervin Howell", "posts": 1}], "failed": [9]}, "`await dashboard([1, 2, 9])` → আশা ছিল {\"ok\": [{\"name\": \"Leanne Graham\", \"posts\": 3}, {\"name\": \"Ervin Howell\", \"posts\": 1}], \"failed\": [9]}");
});
test("[l19/33-dashboard] ফল: `await dashboard([])`", async () => {
  const m = fresh(F("dashboard.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/posts?userId=1": [{ id: 1 }, { id: 2 }, { id: 3 }], "https://jsonplaceholder.typicode.com/posts?userId=2": [{ id: 11 }] }); return m.dashboard([]) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), {"ok": [], "failed": []}, "`await dashboard([])` → আশা ছিল {\"ok\": [], \"failed\": []}");
});
test("[l19/33-dashboard] ফল: চারটা 120 ms-এর অনুরোধ, 300 ms-এর কম (একসাথে)", async () => {
  const m = fresh(F("dashboard.js"));
  let v;
  try {
    v = await (async () => { const routes = { "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/posts?userId=1": [{ id: 1 }, { id: 2 }, { id: 3 }], "https://jsonplaceholder.typicode.com/posts?userId=2": [{ id: 11 }] }; for (const k of Object.keys(routes)) routes[k] = reply(200, routes[k], 120); globalThis.fetch = fakeFetch(routes); const t = Date.now(); await m.dashboard([1, 2]); return Date.now() - t < 300 })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), true, "চারটা 120 ms-এর অনুরোধ, 300 ms-এর কম (একসাথে) → আশা ছিল true");
});
