const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/29-fix-div-button] page: `#like`-এর tag", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$("#like").tagName); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "BUTTON", "`#like`-এর tag → আশা ছিল \"BUTTON\"");
});
test("[l20/29-fix-div-button] page: type আর aria-pressed", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return ([p.$("#like").getAttribute("type"), p.$("#like").getAttribute("aria-pressed")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["button", "false"], "type আর aria-pressed → আশা ছিল [\"button\", \"false\"]");
});
test("[l20/29-fix-div-button] page: `#likes`-এর role আর aria-live", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return ([p.$("#likes").getAttribute("role"), p.$("#likes").getAttribute("aria-live")]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["status", "polite"], "`#likes`-এর role আর aria-live → আশা ছিল [\"status\", \"polite\"]");
});
test("[l20/29-fix-div-button] page: click করলে", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#like"); return [p.text("#like"), p.text("#likes")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["♥ ভালো লেগেছে", "1 জন"], "click করলে → আশা ছিল [\"♥ ভালো লেগেছে\", \"1 জন\"]");
});
test("[l20/29-fix-div-button] page: Tab-এ পৌঁছায় (tabIndex 0)", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return (p.$("#like").tabIndex); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), 0, "Tab-এ পৌঁছায় (tabIndex 0) → আশা ছিল 0");
});
