const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/22-fix-states] page: ঠিক উত্তর", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({ "https://api.github.com/users/rina": { name: "Rina <b>Akter</b>", public_repos: 7 } }) });
  let v;
  try {
    v = await (async () => { await p.settle(50); return [p.text("#who"), p.text("#info"), p.$$("#who b").length] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["Rina <b>Akter</b>", "7টা public repo", 0], "ঠিক উত্তর → আশা ছিল [\"Rina <b>Akter</b>\", \"7টা public repo\", 0]");
});
test("[l20/22-fix-states] page: 404", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({}) });
  let v;
  try {
    v = await (async () => { await p.settle(50); return [p.text("#who"), p.text("#info")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["পাওয়া যায়নি", ""], "404 → আশা ছিল [\"পাওয়া যায়নি\", \"\"]");
});
