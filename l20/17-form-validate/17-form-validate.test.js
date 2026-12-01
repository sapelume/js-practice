const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/17-form-validate] page: খালি form submit", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.submit("#signup"); return [p.text("#name-error"), p.text("#email-error"), p.text("#status")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["নাম অন্তত 2 অক্ষরের হবে", "ঠিক email দাও", ""], "খালি form submit → আশা ছিল [\"নাম অন্তত 2 অক্ষরের হবে\", \"ঠিক email দাও\", \"\"]");
});
test("[l20/17-form-validate] page: নাম 1 অক্ষর, email ভুল", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#name", "র"); p.type("#email", "rina@"); p.submit("#signup"); return [p.text("#name-error"), p.text("#email-error"), p.text("#status")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["নাম অন্তত 2 অক্ষরের হবে", "ঠিক email দাও", ""], "নাম 1 অক্ষর, email ভুল → আশা ছিল [\"নাম অন্তত 2 অক্ষরের হবে\", \"ঠিক email দাও\", \"\"]");
});
test("[l20/17-form-validate] page: সব ঠিক: [errors, status, পরে নামের ঘর]", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#name", " নীলা "); p.type("#email", "nila@example.com"); p.submit("#signup"); return [...[p.text("#name-error"), p.text("#email-error"), p.text("#status")], p.$("#name").value] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["", "", "স্বাগতম, নীলা!", ""], "সব ঠিক: [errors, status, পরে নামের ঘর] → আশা ছিল [\"\", \"\", \"স্বাগতম, নীলা!\", \"\"]");
});
