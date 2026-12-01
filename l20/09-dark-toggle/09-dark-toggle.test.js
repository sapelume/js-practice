const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/09-dark-toggle] page: click-এর আগে [html-এর class, লেখা, aria-pressed]", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return ([p.document.documentElement.className, p.text("#theme-toggle"), p.$("#theme-toggle").getAttribute("aria-pressed")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["", "Dark", "false"], "click-এর আগে [html-এর class, লেখা, aria-pressed] → আশা ছিল [\"\", \"Dark\", \"false\"]");
});
test("[l20/09-dark-toggle] page: একবার click", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#theme-toggle"); return [p.document.documentElement.className, p.text("#theme-toggle"), p.$("#theme-toggle").getAttribute("aria-pressed")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["dark", "Light", "true"], "একবার click → আশা ছিল [\"dark\", \"Light\", \"true\"]");
});
test("[l20/09-dark-toggle] page: দুবার click", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#theme-toggle"); p.click("#theme-toggle"); return [p.document.documentElement.className, p.text("#theme-toggle"), p.$("#theme-toggle").getAttribute("aria-pressed")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["", "Dark", "false"], "দুবার click → আশা ছিল [\"\", \"Dark\", \"false\"]");
});
