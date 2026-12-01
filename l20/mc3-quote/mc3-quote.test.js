const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/mc3-quote] page: click: [আনার সময়, disabled, তারপর বাণী, লেখক, disabled]", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({ "https://dummyjson.com/quotes/random": reply(200, { quote: "Talk is cheap. Show me the code.", author: "Linus Torvalds" }, 40) }) });
  let v;
  try {
    v = await (async () => { p.click("#new-quote"); const during = [p.text("#quote"), p.$("#new-quote").disabled]; await p.settle(100); return [...during, p.text("#quote"), p.text("#author"), p.$("#new-quote").disabled] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["আনছি…", true, "Talk is cheap. Show me the code.", "— Linus Torvalds", false], "click: [আনার সময়, disabled, তারপর বাণী, লেখক, disabled] → আশা ছিল [\"আনছি…\", true, \"Talk is cheap. Show me the code.\", \"— Linus Torvalds\", false]");
});
test("[l20/mc3-quote] page: server-এর ভুল", async () => {
  const p = await openPage(__dirname, { fetch: fakeFetch({ "https://dummyjson.com/quotes/random": reply(500, {}) }) });
  let v;
  try {
    v = await (async () => { p.click("#new-quote"); await p.settle(60); return [p.text("#quote"), p.text("#author"), p.$("#new-quote").disabled] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["এখন আনা গেল না", "", false], "server-এর ভুল → আশা ছিল [\"এখন আনা গেল না\", \"\", false]");
});
