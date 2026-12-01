const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/21-repo-list] page: ঠিক শুরুতে (উত্তর আসার আগে)", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({ "https://api.github.com/users/rina/repos?sort=updated&per_page=6": reply(200, [{ name: "task-manager", html_url: "https://github.com/rina/task-manager", description: "terminal-এর task manager" }, { name: "js-practice", html_url: "https://github.com/rina/js-practice", description: null }, { name: "my-portfolio", html_url: "https://github.com/rina/my-portfolio", description: "<img src=x onerror=alert(1)>" }], 50) }) });
  let v;
  try {
    v = await (async () => { return (p.text("#repo-status")); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "GitHub থেকে আনছি…", "ঠিক শুরুতে (উত্তর আসার আগে) → আশা ছিল \"GitHub থেকে আনছি…\"");
});
test("[l20/21-repo-list] page: উত্তর এলে [status, li-এর লেখা, img কয়টা]", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({ "https://api.github.com/users/rina/repos?sort=updated&per_page=6": [{ name: "task-manager", html_url: "https://github.com/rina/task-manager", description: "terminal-এর task manager" }, { name: "js-practice", html_url: "https://github.com/rina/js-practice", description: null }, { name: "my-portfolio", html_url: "https://github.com/rina/my-portfolio", description: "<img src=x onerror=alert(1)>" }] }) });
  let v;
  try {
    v = await (async () => { await p.settle(100); return [p.text("#repo-status"), p.$$("#repo-list li").map((li) => li.textContent), p.$$("#repo-list img").length] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["3টা repo", ["task-managerterminal-এর task manager", "js-practiceবিবরণ নেই", "my-portfolio<img src=x onerror=alert(1)>"], 0], "উত্তর এলে [status, li-এর লেখা, img কয়টা] → আশা ছিল [\"3টা repo\", [\"task-managerterminal-এর task manager\", \"js-practiceবিবরণ নেই\", \"my-portfolio<img src=x onerror=alert(1)>\"], 0]");
});
test("[l20/21-repo-list] page: খালি তালিকা", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({ "https://api.github.com/users/rina/repos?sort=updated&per_page=6": [] }) });
  let v;
  try {
    v = await (async () => { await p.settle(50); return [p.text("#repo-status"), p.$$("#repo-list li").map((li) => li.textContent), p.$$("#repo-list img").length] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["এখনো কোনো public repo নেই", [], 0], "খালি তালিকা → আশা ছিল [\"এখনো কোনো public repo নেই\", [], 0]");
});
test("[l20/21-repo-list] page: GitHub 403 দিলে", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({ "https://api.github.com/users/rina/repos?sort=updated&per_page=6": reply(403, {}) }) });
  let v;
  try {
    v = await (async () => { await p.settle(50); return [p.text("#repo-status"), p.$$("#repo-list li").map((li) => li.textContent), p.$$("#repo-list img").length] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["আনা গেল না (HTTP 403)", [], 0], "GitHub 403 দিলে → আশা ছিল [\"আনা গেল না (HTTP 403)\", [], 0]");
});
test("[l20/21-repo-list] page: net নেই", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({ "https://api.github.com/users/rina/repos?sort=updated&per_page=6": new TypeError("fetch failed") }) });
  let v;
  try {
    v = await (async () => { await p.settle(50); return [p.text("#repo-status"), p.$$("#repo-list li").map((li) => li.textContent), p.$$("#repo-list img").length] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["আনা গেল না (fetch failed)", [], 0], "net নেই → আশা ছিল [\"আনা গেল না (fetch failed)\", [], 0]");
});
