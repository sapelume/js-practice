const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/20-account] page: খালি form", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.submit("#account"); return [p.text("#user-error"), p.text("#pass-error"), p.text("#again-error"), p.text("#status"), p.document.activeElement.id || null] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["ঠিক username দাও: 3–15টা a-z, 0-9, _", "password অন্তত 8 অক্ষর, একটা সংখ্যা সহ", "", "", "user"], "খালি form → আশা ছিল [\"ঠিক username দাও: 3–15টা a-z, 0-9, _\", \"password অন্তত 8 অক্ষর, একটা সংখ্যা সহ\", \"\", \"\", \"user\"]");
});
test("[l20/20-account] page: password-এ সংখ্যা নেই", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#user", "rina_01"); p.type("#pass", "password"); p.type("#again", "password"); p.submit("#account"); return [p.text("#user-error"), p.text("#pass-error"), p.text("#again-error"), p.text("#status"), p.document.activeElement.id || null] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["", "password অন্তত 8 অক্ষর, একটা সংখ্যা সহ", "", "", "pass"], "password-এ সংখ্যা নেই → আশা ছিল [\"\", \"password অন্তত 8 অক্ষর, একটা সংখ্যা সহ\", \"\", \"\", \"pass\"]");
});
test("[l20/20-account] page: দুবার আলাদা", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#user", "rina_01"); p.type("#pass", "secret123"); p.type("#again", "secret124"); p.submit("#account"); return [p.text("#user-error"), p.text("#pass-error"), p.text("#again-error"), p.text("#status"), p.document.activeElement.id || null] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["", "", "দুবারের password মেলেনি", "", "again"], "দুবার আলাদা → আশা ছিল [\"\", \"\", \"দুবারের password মেলেনি\", \"\", \"again\"]");
});
test("[l20/20-account] page: সব ঠিক", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#user", "rina_01"); p.type("#pass", "secret123"); p.type("#again", "secret123"); p.submit("#account"); return [p.text("#user-error"), p.text("#pass-error"), p.text("#again-error"), p.text("#status"), p.document.activeElement.id || null] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["", "", "", "Account তৈরি: rina_01", null], "সব ঠিক → আশা ছিল [\"\", \"\", \"\", \"Account তৈরি: rina_01\", null]");
});
