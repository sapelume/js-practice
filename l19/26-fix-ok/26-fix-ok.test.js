const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/26-fix-ok] ফল: `await postTitle(2)`", async () => {
  const m = fresh(F("post.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/posts/1": { id: 1, userId: 1, title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit" }, "https://jsonplaceholder.typicode.com/posts/2": { id: 2, userId: 1, title: "qui est esse" } }); return m.postTitle(2) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "qui est esse", "`await postTitle(2)` → আশা ছিল \"qui est esse\"");
});
test("[l19/26-fix-ok] ফল: `await postTitle(1)`", async () => {
  const m = fresh(F("post.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/posts/1": { id: 1, userId: 1, title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit" }, "https://jsonplaceholder.typicode.com/posts/2": { id: 2, userId: 1, title: "qui est esse" } }); return m.postTitle(1) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "sunt aut facere repellat provident occaecati excepturi optio reprehenderit", "`await postTitle(1)` → আশা ছিল \"sunt aut facere repellat provident occaecati excepturi optio reprehenderit\"");
});
test("[l19/26-fix-ok] ফল: `await postTitle(500)` (নেই)", async () => {
  const m = fresh(F("post.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/posts/1": { id: 1, userId: 1, title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit" }, "https://jsonplaceholder.typicode.com/posts/2": { id: 2, userId: 1, title: "qui est esse" } }); try { return await m.postTitle(500); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: post 500 পাওয়া যায়নি (HTTP 404)", "`await postTitle(500)` (নেই) → আশা ছিল \"Error: post 500 পাওয়া যায়নি (HTTP 404)\"");
});
