const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/04-audit] page: `#summary`", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.text("#summary")); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "3টা section, 3টা link, 1টা ছবিতে alt নেই", "`#summary` → আশা ছিল \"3টা section, 3টা link, 1টা ছবিতে alt নেই\"");
});
test("[l20/04-audit] page: `missing-alt` পেল কোন ছবি", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$(".missing-alt").map((i) => i.getAttribute("src"))); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["p2.png"], "`missing-alt` পেল কোন ছবি → আশা ছিল [\"p2.png\"]");
});
