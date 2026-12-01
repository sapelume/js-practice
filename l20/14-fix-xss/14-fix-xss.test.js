const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/14-fix-xss] page: মন্তব্যের লেখা", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$("#comments li").map((l) => l.textContent)); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["নীলা: দারুণ portfolio!", "অচেনা: <img src=\"x\" onerror=\"alert('ধরা খেলে')\">", "করিম: dark mode-টা সুন্দর"], "মন্তব্যের লেখা → আশা ছিল [\"নীলা: দারুণ portfolio!\", \"অচেনা: <img src=\\\"x\\\" onerror=\\\"alert('ধরা খেলে')\\\">\", \"করিম: dark mode-টা সুন্দর\"]");
});
test("[l20/14-fix-xss] page: `img` তৈরি হলো কয়টা (হওয়ার কথা নয়)", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$("#comments img").length); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 0, "`img` তৈরি হলো কয়টা (হওয়ার কথা নয়) → আশা ছিল 0");
});
test("[l20/14-fix-xss] page: `strong`-এর লেখা", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$$("#comments strong").map((s) => s.textContent)); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["নীলা", "অচেনা", "করিম"], "`strong`-এর লেখা → আশা ছিল [\"নীলা\", \"অচেনা\", \"করিম\"]");
});
test("[l20/14-fix-xss] code-এর নিয়ম: innerHTML নয়।", () => {
  assert.doesNotMatch(source(F("main.js")), /innerHTML/, "innerHTML নয়।");
});
