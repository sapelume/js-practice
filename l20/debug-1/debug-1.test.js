const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/debug-1] page: খোলার পরে", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return ([p.text(".title"), p.text("#points")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["স্কোর বোর্ড", "0"], "খোলার পরে → আশা ছিল [\"স্কোর বোর্ড\", \"0\"]");
});
test("[l20/debug-1] page: দুবার click", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#add5"); p.click("#add5"); return p.text("#points") })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "10", "দুবার click → আশা ছিল \"10\"");
});
