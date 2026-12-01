const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/project-report] ফল: `await report(1)`", async () => {
  const m = fresh(F("report.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/posts?userId=1": [{ title: "sunt aut facere" }, { title: "qui est esse" }, { title: "ea molestias quasi" }, { title: "eum et est occaecati" }, { title: "nesciunt quas odio" }], "https://jsonplaceholder.typicode.com/posts?userId=2": [{ title: "et ea vero quia laudantium autem" }] }); return m.report(1) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["Leanne Graham (Sincere@april.biz)", "5টা post", "- sunt aut facere", "- qui est esse", "- ea molestias quasi", "… আরও 2টা"], "`await report(1)` → আশা ছিল [\"Leanne Graham (Sincere@april.biz)\", \"5টা post\", \"- sunt aut facere\", \"- qui est esse\", \"- ea molestias quasi\", \"… আরও 2টা\"]");
});
test("[l19/project-report] ফল: `await report(2)`", async () => {
  const m = fresh(F("report.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/posts?userId=1": [{ title: "sunt aut facere" }, { title: "qui est esse" }, { title: "ea molestias quasi" }, { title: "eum et est occaecati" }, { title: "nesciunt quas odio" }], "https://jsonplaceholder.typicode.com/posts?userId=2": [{ title: "et ea vero quia laudantium autem" }] }); return m.report(2) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["Ervin Howell (Shanna@melissa.tv)", "1টা post", "- et ea vero quia laudantium autem"], "`await report(2)` → আশা ছিল [\"Ervin Howell (Shanna@melissa.tv)\", \"1টা post\", \"- et ea vero quia laudantium autem\"]");
});
test("[l19/project-report] ফল: `await report(77)`", async () => {
  const m = fresh(F("report.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/posts?userId=1": [{ title: "sunt aut facere" }, { title: "qui est esse" }, { title: "ea molestias quasi" }, { title: "eum et est occaecati" }, { title: "nesciunt quas odio" }], "https://jsonplaceholder.typicode.com/posts?userId=2": [{ title: "et ea vero quia laudantium autem" }] }); try { return await m.report(77); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: user 77 পাওয়া যায়নি", "`await report(77)` → আশা ছিল \"Error: user 77 পাওয়া যায়নি\"");
});
test("[l19/project-report] ফল: দুটো 150 ms-এর অনুরোধ, 280 ms-এর কম (একসাথে)", async () => {
  const m = fresh(F("report.js"));
  let v;
  try {
    v = await (async () => { const routes = { "https://jsonplaceholder.typicode.com/users/1": { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }, "https://jsonplaceholder.typicode.com/users/2": { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" }, "https://jsonplaceholder.typicode.com/posts?userId=1": [{ title: "sunt aut facere" }, { title: "qui est esse" }, { title: "ea molestias quasi" }, { title: "eum et est occaecati" }, { title: "nesciunt quas odio" }], "https://jsonplaceholder.typicode.com/posts?userId=2": [{ title: "et ea vero quia laudantium autem" }] }; for (const k of Object.keys(routes)) routes[k] = reply(200, routes[k], 150); globalThis.fetch = fakeFetch(routes); const t = Date.now(); await m.report(1); return Date.now() - t < 280 })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), true, "দুটো 150 ms-এর অনুরোধ, 280 ms-এর কম (একসাথে) → আশা ছিল true");
});
test("[l19/project-report] code-এর নিয়ম: user আর post একসাথে: Promise.all।", () => {
  assert.match(source(F("report.js")), /Promise\.all/, "user আর post একসাথে: Promise.all।");
});
test("[l19/project-report] code-এর নিয়ম: নিচে `require.main === module` অংশ।", () => {
  assert.match(source(F("report.js")), /require\.main\s*===\s*module/, "নিচে `require.main === module` অংশ।");
});
