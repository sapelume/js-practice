const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/independent] page: আগে দুটো রাখা", async () => {
  const p = await openPage(__dirname, { storage: { expenses: '[{"what":"চাল","amount":160},{"what":"ডাল","amount":120}]' } });
  let v;
  try {
    v = await (async () => { return ([p.$$("#items li").map((l) => l.textContent), p.text("#total")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [["চাল: 160 টাকা", "ডাল: 120 টাকা"], "মোট 280 টাকা"], "আগে দুটো রাখা → আশা ছিল [[\"চাল: 160 টাকা\", \"ডাল: 120 টাকা\"], \"মোট 280 টাকা\"]");
});
test("[l20/independent] page: খালি, ভুল টাকা, তারপর ঠিক", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.submit("#expense"); const e1 = p.text("#error"); p.type("#what", "তেল"); p.type("#amount", "12.5"); p.submit("#expense"); const e2 = p.text("#error"); p.type("#amount", "190"); p.submit("#expense"); return [e1, e2, p.text("#error"), p.$$("#items li").map((l) => l.textContent), p.text("#total"), JSON.parse(p.window.localStorage.getItem("expenses")), p.$("#what").value] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["কী কিনলে লেখো", "টাকা হতে হবে 0-এর বেশি পূর্ণ সংখ্যা", "", ["তেল: 190 টাকা"], "মোট 190 টাকা", [{"what": "তেল", "amount": 190}], ""], "খালি, ভুল টাকা, তারপর ঠিক → আশা ছিল [\"কী কিনলে লেখো\", \"টাকা হতে হবে 0-এর বেশি পূর্ণ সংখ্যা\", \"\", [\"তেল: 190 টাকা\"], \"মোট 190 টাকা\", [{\"what\": \"তেল\", \"amount\": 190}], \"\"]");
});
test("[l20/independent] page: সব মুছে ফেলো", async () => {
  const p = await openPage(__dirname, { storage: { expenses: '[{"what":"চাল","amount":160}]' } });
  let v;
  try {
    v = await (async () => { p.click("#clear"); return [p.$$("#items li").length, p.text("#total"), p.window.localStorage.getItem("expenses")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [0, "মোট 0 টাকা", "[]"], "সব মুছে ফেলো → আশা ছিল [0, \"মোট 0 টাকা\", \"[]\"]");
});
test("[l20/independent] page: storage ভাঙা", async () => {
  const p = await openPage(__dirname, { storage: { expenses: "[{ভাঙা" } });
  let v;
  try {
    v = await (async () => { return ([p.$$("#items li").length, p.text("#total")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [0, "মোট 0 টাকা"], "storage ভাঙা → আশা ছিল [0, \"মোট 0 টাকা\"]");
});
