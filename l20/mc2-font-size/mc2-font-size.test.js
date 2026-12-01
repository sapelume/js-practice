const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/mc2-font-size] page: প্রথমবার", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return ([p.document.documentElement.style.fontSize, p.text("#size"), p.$("#smaller").disabled, p.$("#bigger").disabled]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["16px", "16px", false, false], "প্রথমবার → আশা ছিল [\"16px\", \"16px\", false, false]");
});
test("[l20/mc2-font-size] page: A+ দুবার [..., storage]", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#bigger"); p.click("#bigger"); return [...[p.document.documentElement.style.fontSize, p.text("#size"), p.$("#smaller").disabled, p.$("#bigger").disabled], p.window.localStorage.getItem("font-size")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["20px", "20px", false, false, "20"], "A+ দুবার [..., storage] → আশা ছিল [\"20px\", \"20px\", false, false, \"20\"]");
});
test("[l20/mc2-font-size] page: আগে 22 রাখা", async () => {
  const p = await openPage(__dirname, { storage: { "font-size": "22" } });
  let v;
  try {
    v = await (async () => { return ([p.document.documentElement.style.fontSize, p.text("#size"), p.$("#smaller").disabled, p.$("#bigger").disabled]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["22px", "22px", false, true], "আগে 22 রাখা → আশা ছিল [\"22px\", \"22px\", false, true]");
});
test("[l20/mc2-font-size] page: storage-এ \"abc\"", async () => {
  const p = await openPage(__dirname, { storage: { "font-size": "abc" } });
  let v;
  try {
    v = await (async () => { return ([p.document.documentElement.style.fontSize, p.text("#size"), p.$("#smaller").disabled, p.$("#bigger").disabled]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["16px", "16px", false, false], "storage-এ \"abc\" → আশা ছিল [\"16px\", \"16px\", false, false]");
});
test("[l20/mc2-font-size] page: A− তিনবার (14-এর নিচে নয়)", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#smaller"); p.click("#smaller"); p.click("#smaller"); return [p.document.documentElement.style.fontSize, p.text("#size"), p.$("#smaller").disabled, p.$("#bigger").disabled] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["14px", "14px", true, false], "A− তিনবার (14-এর নিচে নয়) → আশা ছিল [\"14px\", \"14px\", true, false]");
});
