const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/08-mark-done] page: li-এর লেখা", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$("#todos li").map((l) => l.textContent)); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["বাজার করা", "রান্না", "বিল দেওয়া", "ওষুধ আনা", "হিসাব মেলানো"], "li-এর লেখা → আশা ছিল [\"বাজার করা\", \"রান্না\", \"বিল দেওয়া\", \"ওষুধ আনা\", \"হিসাব মেলানো\"]");
});
test("[l20/08-mark-done] page: `done` কোনগুলো", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$(".done").map((l) => l.textContent)); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["বাজার করা", "বিল দেওয়া"], "`done` কোনগুলো → আশা ছিল [\"বাজার করা\", \"বিল দেওয়া\"]");
});
test("[l20/08-mark-done] page: `#progress`", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.text("#progress")); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "2/5 শেষ", "`#progress` → আশা ছিল \"2/5 শেষ\"");
});
