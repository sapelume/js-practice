const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/28-draft] page: কোনো খসড়া নেই", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return ([p.$("#text").value, p.text("#saved")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["", ""], "কোনো খসড়া নেই → আশা ছিল [\"\", \"\"]");
});
test("[l20/28-draft] page: আগের খসড়া আছে", async () => {
  const p = await openPage(__dirname, { storage: { draft: "আজ বৃষ্টি হলো" } });
  let v;
  try {
    v = await (async () => { return ([p.$("#text").value, p.text("#saved")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["আজ বৃষ্টি হলো", "আগের খসড়া ফিরিয়ে আনা হলো"], "আগের খসড়া আছে → আশা ছিল [\"আজ বৃষ্টি হলো\", \"আগের খসড়া ফিরিয়ে আনা হলো\"]");
});
test("[l20/28-draft] page: লিখলে", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#text", "নতুন লেখা"); return [p.window.localStorage.getItem("draft"), p.text("#saved")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["নতুন লেখা", "খসড়া রাখা হলো"], "লিখলে → আশা ছিল [\"নতুন লেখা\", \"খসড়া রাখা হলো\"]");
});
test("[l20/28-draft] page: জমা দিলে", async () => {
  const p = await openPage(__dirname, { storage: { draft: "আজ বৃষ্টি হলো" } });
  let v;
  try {
    v = await (async () => { p.submit("#note"); return [p.$("#text").value, p.window.localStorage.getItem("draft"), p.text("#saved")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["", null, "জমা হলো, খসড়া মুছে ফেলা হলো"], "জমা দিলে → আশা ছিল [\"\", null, \"জমা হলো, খসড়া মুছে ফেলা হলো\"]");
});
