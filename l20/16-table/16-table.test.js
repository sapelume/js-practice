const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/16-table] page: সারিগুলো", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$("#rows tr").map((tr) => [...tr.children].map((td) => td.textContent).join(" | "))); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["নীলা | 91 | A+", "সুমি | 85 | A+", "রহিম | 72 | A", "করিম | 28 | ফেল"], "সারিগুলো → আশা ছিল [\"নীলা | 91 | A+\", \"সুমি | 85 | A+\", \"রহিম | 72 | A\", \"করিম | 28 | ফেল\"]");
});
test("[l20/16-table] page: `fail` কার", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$(".fail").map((tr) => tr.firstElementChild.textContent)); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["করিম"], "`fail` কার → আশা ছিল [\"করিম\"]");
});
test("[l20/16-table] page: `#best`", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.text("#best")); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "সেরা: নীলা (91)", "`#best` → আশা ছিল \"সেরা: নীলা (91)\"");
});
