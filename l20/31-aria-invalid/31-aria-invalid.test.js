const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/31-aria-invalid] page: খোলার পরে", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return ([p.$("#email").getAttribute("aria-invalid"), p.$("#email").getAttribute("aria-describedby"), p.text("#email-error"), p.document.activeElement.id || null]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [null, "email-error", "", null], "খোলার পরে → আশা ছিল [null, \"email-error\", \"\", null]");
});
test("[l20/31-aria-invalid] page: ভুল email", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#email", "rina@"); p.submit("#contact"); return [p.$("#email").getAttribute("aria-invalid"), p.$("#email").getAttribute("aria-describedby"), p.text("#email-error"), p.document.activeElement.id || null] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["true", "email-error", "ঠিক email দাও", "email"], "ভুল email → আশা ছিল [\"true\", \"email-error\", \"ঠিক email দাও\", \"email\"]");
});
test("[l20/31-aria-invalid] page: ঠিক email", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#email", "rina@example.com"); p.submit("#contact"); return [p.$("#email").getAttribute("aria-invalid"), p.$("#email").getAttribute("aria-describedby"), p.text("#email-error"), p.document.activeElement.id || null] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["false", "email-error", "", null], "ঠিক email → আশা ছিল [\"false\", \"email-error\", \"\", null]");
});
