const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/05-update] page: `#name`", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.text("#name")); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Rina Akter", "`#name` → আশা ছিল \"Rina Akter\"");
});
test("[l20/05-update] page: `#count`", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.text("#count")); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "4", "`#count` → আশা ছিল \"4\"");
});
test("[l20/05-update] page: `highlight` পেল কোন card", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$(".highlight").map((c) => c.textContent.trim())); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["Portfolio", "npm"], "`highlight` পেল কোন card → আশা ছিল [\"Portfolio\", \"npm\"]");
});
