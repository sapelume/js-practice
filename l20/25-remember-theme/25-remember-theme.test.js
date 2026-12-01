const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/25-remember-theme] page: কিছু মনে রাখা নেই, computer light", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return ([p.document.documentElement.className, p.text("#theme-toggle"), p.$("#theme-toggle").getAttribute("aria-pressed")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["", "Dark", "false"], "কিছু মনে রাখা নেই, computer light → আশা ছিল [\"\", \"Dark\", \"false\"]");
});
test("[l20/25-remember-theme] page: কিছু মনে রাখা নেই, computer dark", async () => {
  const p = await openPage(__dirname, { prefersDark: true });
  let v;
  try {
    v = await (async () => { return ([p.document.documentElement.className, p.text("#theme-toggle"), p.$("#theme-toggle").getAttribute("aria-pressed")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["dark", "Light", "true"], "কিছু মনে রাখা নেই, computer dark → আশা ছিল [\"dark\", \"Light\", \"true\"]");
});
test("[l20/25-remember-theme] page: আগে \"light\" রাখা, computer dark", async () => {
  const p = await openPage(__dirname, { storage: { theme: "light" }, prefersDark: true });
  let v;
  try {
    v = await (async () => { return ([p.document.documentElement.className, p.text("#theme-toggle"), p.$("#theme-toggle").getAttribute("aria-pressed")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["", "Dark", "false"], "আগে \"light\" রাখা, computer dark → আশা ছিল [\"\", \"Dark\", \"false\"]");
});
test("[l20/25-remember-theme] page: click করলে [..., storage-এ কী]", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#theme-toggle"); return [...[p.document.documentElement.className, p.text("#theme-toggle"), p.$("#theme-toggle").getAttribute("aria-pressed")], p.window.localStorage.getItem("theme")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["dark", "Light", "true", "dark"], "click করলে [..., storage-এ কী] → আশা ছিল [\"dark\", \"Light\", \"true\", \"dark\"]");
});
