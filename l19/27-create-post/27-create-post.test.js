const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/27-create-post] ফল: নতুন post-এর id", async () => {
  const m = fresh(F("create.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "POST https://jsonplaceholder.typicode.com/posts": reply(201, { id: 101, title: "রিনার প্রথম post", body: "আজ async শিখলাম", userId: 1 }) }); return (await m.createPost({ title: "রিনার প্রথম post", body: "আজ async শিখলাম", userId: 1 })).id })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 101, "নতুন post-এর id → আশা ছিল 101");
});
test("[l19/27-create-post] ফল: অনুরোধে method, ঠিকানা, header, body", async () => {
  const m = fresh(F("create.js"));
  let v;
  try {
    v = await (async () => { const calls = []; globalThis.fetch = fakeFetch({ "POST https://jsonplaceholder.typicode.com/posts": reply(201, { id: 101, title: "রিনার প্রথম post", body: "আজ async শিখলাম", userId: 1 }) }, calls); await m.createPost({ title: "ক", body: "খ", userId: 1 }); const c = calls[0]; return [c.method, c.url, c.headers["Content-Type"], JSON.parse(c.body)] })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["POST", "https://jsonplaceholder.typicode.com/posts", "application/json", {"title": "ক", "body": "খ", "userId": 1}], "অনুরোধে method, ঠিকানা, header, body → আশা ছিল [\"POST\", \"https://jsonplaceholder.typicode.com/posts\", \"application/json\", {\"title\": \"ক\", \"body\": \"খ\", \"userId\": 1}]");
});
test("[l19/27-create-post] ফল: server-এর ভুল (500)", async () => {
  const m = fresh(F("create.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "POST https://jsonplaceholder.typicode.com/posts": reply(500, {}) }); try { return await m.createPost({ title: "x" }); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: HTTP 500", "server-এর ভুল (500) → আশা ছিল \"Error: HTTP 500\"");
});
