const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/13-build-list] page: link-এর লেখা", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$("#list a").map((a) => a.textContent)); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["নীলা", "করিম", "<b>সুমি</b>"], "link-এর লেখা → আশা ছিল [\"নীলা\", \"করিম\", \"<b>সুমি</b>\"]");
});
test("[l20/13-build-list] page: link-এর ঠিকানা", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$("#list a").map((a) => a.href)); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["https://github.com/nila-dev", "https://github.com/karim42", "https://github.com/sumi"], "link-এর ঠিকানা → আশা ছিল [\"https://github.com/nila-dev\", \"https://github.com/karim42\", \"https://github.com/sumi\"]");
});
test("[l20/13-build-list] page: `<b>` element তৈরি হলো কয়টা (হওয়ার কথা নয়)", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$("#list b").length); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 0, "`<b>` element তৈরি হলো কয়টা (হওয়ার কথা নয়) → আশা ছিল 0");
});
test("[l20/13-build-list] page: `#total`", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.text("#total")); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "3 জন বন্ধু", "`#total` → আশা ছিল \"3 জন বন্ধু\"");
});
