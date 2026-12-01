const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/12-char-counter] page: `পানি খেও` লিখলে", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#msg", "পানি খেও"); return [p.text("#left"), p.$("#send").disabled] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["বাকি 12", false], "`পানি খেও` লিখলে → আশা ছিল [\"বাকি 12\", false]");
});
test("[l20/12-char-counter] page: 25 অক্ষর", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#msg", "x".repeat(25)); return [p.text("#left"), p.$("#left").classList.contains("over"), p.$("#send").disabled] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["5 অক্ষর বেশি", true, true], "25 অক্ষর → আশা ছিল [\"5 অক্ষর বেশি\", true, true]");
});
test("[l20/12-char-counter] page: বেশি থেকে আবার কম", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#msg", "x".repeat(25)); p.type("#msg", "ok"); return [p.text("#left"), p.$("#left").classList.contains("over"), p.$("#send").disabled] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["বাকি 18", false, false], "বেশি থেকে আবার কম → আশা ছিল [\"বাকি 18\", false, false]");
});
