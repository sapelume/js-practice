const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/26-fix-storage] page: প্রথমবার", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return ([p.text("#visits"), p.window.localStorage.getItem("visits")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["তুমি 1 বার এসেছ", "1"], "প্রথমবার → আশা ছিল [\"তুমি 1 বার এসেছ\", \"1\"]");
});
test("[l20/26-fix-storage] page: আগে 4 বার এসেছিল", async () => {
  const p = await openPage(__dirname, { storage: { visits: "4" } });
  let v;
  try {
    v = await (async () => { return (p.text("#visits")); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "তুমি 5 বার এসেছ", "আগে 4 বার এসেছিল → আশা ছিল \"তুমি 5 বার এসেছ\"");
});
test("[l20/26-fix-storage] page: আগে English রাখা", async () => {
  const p = await openPage(__dirname, { storage: { settings: '{"lang":"en"}' } });
  let v;
  try {
    v = await (async () => { return ([p.text("#hello"), p.$("#lang").value]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["Hello!", "en"], "আগে English রাখা → আশা ছিল [\"Hello!\", \"en\"]");
});
test("[l20/26-fix-storage] page: English বাছলে: [লেখা, storage-এ কী]", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { const s = p.$("#lang"); s.value = "en"; s.dispatchEvent(new p.window.Event("change")); return [p.text("#hello"), JSON.parse(p.window.localStorage.getItem("settings"))] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["Hello!", {"lang": "en"}], "English বাছলে: [লেখা, storage-এ কী] → আশা ছিল [\"Hello!\", {\"lang\": \"en\"}]");
});
