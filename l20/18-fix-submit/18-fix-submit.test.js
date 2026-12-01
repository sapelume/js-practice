const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/18-fix-submit] page: খালি form (Enter-এ submit)", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.submit("#signup"); return [p.text("#name-error"), p.text("#status")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["নাম অন্তত 2 অক্ষরের হবে", ""], "খালি form (Enter-এ submit) → আশা ছিল [\"নাম অন্তত 2 অক্ষরের হবে\", \"\"]");
});
test("[l20/18-fix-submit] page: `করিম` লিখে submit", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#name", "করিম"); p.submit("#signup"); return [p.text("#name-error"), p.text("#status")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["", "স্বাগতম, করিম!"], "`করিম` লিখে submit → আশা ছিল [\"\", \"স্বাগতম, করিম!\"]");
});
