const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/24-user-search] page: খালি লেখা", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({}) });
  let v;
  try {
    v = await (async () => { p.submit("#search"); await p.settle(); return p.text("#result") })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "username লেখো", "খালি লেখা → আশা ছিল \"username লেখো\"");
});
test("[l20/24-user-search] page: octocat: [খোঁজার সময়, disabled, শেষে, disabled]", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({ "https://api.github.com/users/octocat": reply(200, { login: "octocat", name: "The Octocat", public_repos: 8 }, 60) }) });
  let v;
  try {
    v = await (async () => { p.type("#username", "octocat"); p.submit("#search"); const during = [p.text("#result"), p.$("button").disabled]; await p.settle(120); return [...during, p.text("#result"), p.$("button").disabled] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["খুঁজছি…", true, "The Octocat: 8টা repo", false], "octocat: [খোঁজার সময়, disabled, শেষে, disabled] → আশা ছিল [\"খুঁজছি…\", true, \"The Octocat: 8টা repo\", false]");
});
test("[l20/24-user-search] page: নেই এমন username", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({}) });
  let v;
  try {
    v = await (async () => { p.type("#username", "nobody-x"); p.submit("#search"); await p.settle(60); return p.text("#result") })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "nobody-x নামে কেউ নেই", "নেই এমন username → আশা ছিল \"nobody-x নামে কেউ নেই\"");
});
test("[l20/24-user-search] page: GitHub 500 দিলে", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({ "https://api.github.com/users/rina": reply(500, {}) }) });
  let v;
  try {
    v = await (async () => { p.type("#username", "rina"); p.submit("#search"); await p.settle(60); return [p.text("#result"), p.$("button").disabled] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["এখন খোঁজা গেল না", false], "GitHub 500 দিলে → আশা ছিল [\"এখন খোঁজা গেল না\", false]");
});
