const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/mc1-todo] page: দুটো যোগ, খালিটা নয়: [নাম, b কয়টা, বাকি, ঘর]", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#title", "বাজার"); p.submit("#add"); p.type("#title", "  "); p.submit("#add"); p.type("#title", "<b>রান্না</b>"); p.submit("#add"); return [p.$$("#list span").map((s) => s.textContent), p.$$("#list b").length, p.text("#left"), p.$("#title").value] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [["বাজার", "<b>রান্না</b>"], 0, "2টা বাকি", ""], "দুটো যোগ, খালিটা নয়: [নাম, b কয়টা, বাকি, ঘর] → আশা ছিল [[\"বাজার\", \"<b>রান্না</b>\"], 0, \"2টা বাকি\", \"\"]");
});
test("[l20/mc1-todo] page: প্রথমটা শেষ", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#title", "ক"); p.submit("#add"); p.type("#title", "খ"); p.submit("#add"); p.$$("#list button")[0].click(); return [p.$$(".done span").map((s) => s.textContent), p.$$("#list button").map((b) => b.textContent), p.text("#left")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [["ক"], ["ফেরাও", "শেষ"], "1টা বাকি"], "প্রথমটা শেষ → আশা ছিল [[\"ক\"], [\"ফেরাও\", \"শেষ\"], \"1টা বাকি\"]");
});
test("[l20/mc1-todo] page: শেষ, তারপর ফেরাও", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#title", "ক"); p.submit("#add"); const b = p.$("#list button"); b.click(); b.click(); return [p.$$(".done").length, b.textContent, p.text("#left")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [0, "শেষ", "1টা বাকি"], "শেষ, তারপর ফেরাও → আশা ছিল [0, \"শেষ\", \"1টা বাকি\"]");
});
