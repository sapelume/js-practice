const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/debug-3] page: প্রথমবার: [লেখা, storage]", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({ "https://api.github.com/users/rina": { public_repos: 12 } }) });
  let v;
  try {
    v = await (async () => { await p.settle(50); return [p.text("#stars"), JSON.parse(p.window.localStorage.getItem("last"))] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["12টা repo", {"repos": 12, "at": "আজ"}], "প্রথমবার: [লেখা, storage] → আশা ছিল [\"12টা repo\", {\"repos\": 12, \"at\": \"আজ\"}]");
});
test("[l20/debug-3] page: আগে 9 রাখা, এবার 404", async () => {
  const p = await openPage(__dirname, { storage: { last: '{"repos":9,"at":"কাল"}' }, fetch: fakeFetch({}) });
  let v;
  try {
    v = await (async () => { await p.settle(50); return [p.text("#cached"), p.text("#stars")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["আগের বার: 9টা", "আনা গেল না"], "আগে 9 রাখা, এবার 404 → আশা ছিল [\"আগের বার: 9টা\", \"আনা গেল না\"]");
});
