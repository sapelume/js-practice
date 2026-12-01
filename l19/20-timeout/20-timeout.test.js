const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/20-timeout] ফল: 30 ms-এর কাজ, সীমা 200 ms", async () => {
  const m = fresh(F("timeout.js"));
  let v;
  try {
    v = await (async () => { const slow = new Promise((ok) => setTimeout(() => ok("এল"), 30)); return m.withTimeout(slow, 200) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "এল", "30 ms-এর কাজ, সীমা 200 ms → আশা ছিল \"এল\"");
});
test("[l19/20-timeout] ফল: 300 ms-এর কাজ, সীমা 50 ms", async () => {
  const m = fresh(F("timeout.js"));
  let v;
  try {
    v = await (async () => { try { return await m.withTimeout(new Promise((ok) => setTimeout(() => ok("দেরিতে"), 300)), 50); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: সময় শেষ: 50ms", "300 ms-এর কাজ, সীমা 50 ms → আশা ছিল \"Error: সময় শেষ: 50ms\"");
});
test("[l19/20-timeout] ফল: নিজেই ব্যর্থ হলে তার error", async () => {
  const m = fresh(F("timeout.js"));
  let v;
  try {
    v = await (async () => { try { return await m.withTimeout(Promise.reject(new Error("ভাঙা")), 100); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: ভাঙা", "নিজেই ব্যর্থ হলে তার error → আশা ছিল \"Error: ভাঙা\"");
});
