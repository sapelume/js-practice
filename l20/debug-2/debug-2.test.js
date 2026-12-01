const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/debug-2] page: দুটো মন্তব্য আর একটা খালি জমা", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.type("#msg", "সুন্দর site!"); p.submit("#guestbook"); p.submit("#guestbook"); p.type("#msg", "<i>হা</i>"); p.submit("#guestbook"); return [p.$$("#entries li").map((l) => l.textContent), p.$$("#entries i").length, p.$("#msg").value] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [["সুন্দর site!", "<i>হা</i>"], 0, ""], "দুটো মন্তব্য আর একটা খালি জমা → আশা ছিল [[\"সুন্দর site!\", \"<i>হা</i>\"], 0, \"\"]");
});
