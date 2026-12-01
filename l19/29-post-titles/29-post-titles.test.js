const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/29-post-titles] ফল: `await postTitles(1)`", async () => {
  const m = fresh(F("titles.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/posts?userId=1": [{ id: 1, title: "sunt aut facere" }, { id: 2, title: "qui est esse" }, { id: 3, title: "ea molestias quasi" }], "https://jsonplaceholder.typicode.com/posts?userId=7": [], "https://jsonplaceholder.typicode.com/posts?userId=0": reply(500, {}) }); return m.postTitles(1) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["sunt aut facere", "qui est esse", "ea molestias quasi"], "`await postTitles(1)` → আশা ছিল [\"sunt aut facere\", \"qui est esse\", \"ea molestias quasi\"]");
});
test("[l19/29-post-titles] ফল: `await postTitles(7)`", async () => {
  const m = fresh(F("titles.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/posts?userId=1": [{ id: 1, title: "sunt aut facere" }, { id: 2, title: "qui est esse" }, { id: 3, title: "ea molestias quasi" }], "https://jsonplaceholder.typicode.com/posts?userId=7": [], "https://jsonplaceholder.typicode.com/posts?userId=0": reply(500, {}) }); return m.postTitles(7) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [], "`await postTitles(7)` → আশা ছিল []");
});
test("[l19/29-post-titles] ফল: `await postCount(1)`", async () => {
  const m = fresh(F("titles.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/posts?userId=1": [{ id: 1, title: "sunt aut facere" }, { id: 2, title: "qui est esse" }, { id: 3, title: "ea molestias quasi" }], "https://jsonplaceholder.typicode.com/posts?userId=7": [], "https://jsonplaceholder.typicode.com/posts?userId=0": reply(500, {}) }); return m.postCount(1) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 3, "`await postCount(1)` → আশা ছিল 3");
});
test("[l19/29-post-titles] ফল: `await postTitles(0)` (500)", async () => {
  const m = fresh(F("titles.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/posts?userId=1": [{ id: 1, title: "sunt aut facere" }, { id: 2, title: "qui est esse" }, { id: 3, title: "ea molestias quasi" }], "https://jsonplaceholder.typicode.com/posts?userId=7": [], "https://jsonplaceholder.typicode.com/posts?userId=0": reply(500, {}) }); try { return await m.postTitles(0); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: HTTP 500", "`await postTitles(0)` (500) → আশা ছিল \"Error: HTTP 500\"");
});
