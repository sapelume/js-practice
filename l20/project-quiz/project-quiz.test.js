const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/project-quiz] page: Level 1 · \"শুরু করি\": [পর্দা hidden-এর অবস্থা, topic, প্রশ্ন, progress", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#start"); return [[p.$("#start-screen").hidden, p.$("#question-screen").hidden, p.$("#result-screen").hidden], p.text("#q-topic"), p.text("#q-text"), p.text("#progress-text"), p.$("#progress-bar").style.width] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [[true, false, true], "Lesson 10 · Data", "typeof [] কী দেয়?", "প্রশ্ন 1/8", "0%"], "Level 1 · \"শুরু করি\": [পর্দা hidden-এর অবস্থা, topic, প্রশ্ন, progress, bar] → আশা ছিল [[true, false, true], \"Lesson 10 · Data\", \"typeof [] কী দেয়?\", \"প্রশ্ন 1/8\", \"0%\"]");
});
test("[l20/project-quiz] page: Level 2 · option-এর button: [লেখা, key, disabled]", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#start"); return p.$$("#options .option").map((b) => [b.textContent, b.dataset.key, b.disabled]) })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [["\"array\"", "1", false], ["\"object\"", "2", false], ["\"list\"", "3", false], ["\"undefined\"", "4", false]], "Level 2 · option-এর button: [লেখা, key, disabled] → আশা ছিল [[\"\\\"array\\\"\", \"1\", false], [\"\\\"object\\\"\", \"2\", false], [\"\\\"list\\\"\", \"3\", false], [\"\\\"undefined\\\"\", \"4\", false]]");
});
test("[l20/project-quiz] page: Level 2 · ভুলটা (প্রথমটা) চাপলে: [class, disabled]", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#start"); p.$$("#options .option")[0].click(); return p.$$("#options .option").map((b) => [b.className, b.disabled]) })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [["option wrong", true], ["option correct", true], ["option dim", true], ["option dim", true]], "Level 2 · ভুলটা (প্রথমটা) চাপলে: [class, disabled] → আশা ছিল [[\"option wrong\", true], [\"option correct\", true], [\"option dim\", true], [\"option dim\", true]]");
});
test("[l20/project-quiz] page: Level 3 · ঠিকটা চাপলে (তারপর আরেকটা চাপলেও কিছু বদলায় না)", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#start"); const b = p.$$("#options .option"); b[1].click(); b[0].click(); return [p.text("#score-chip"), p.text("#feedback"), p.$("#feedback").className, p.$("#next").hidden] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["Score 1", "ঠিক! array আসলে এক রকম object; array কিনা জানতে Array.isArray()।", "feedback good", false], "Level 3 · ঠিকটা চাপলে (তারপর আরেকটা চাপলেও কিছু বদলায় না) → আশা ছিল [\"Score 1\", \"ঠিক! array আসলে এক রকম object; array কিনা জানতে Array.isArray()।\", \"feedback good\", false]");
});
test("[l20/project-quiz] page: Level 3 · ভুল চাপলে", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#start"); p.$$("#options .option")[3].click(); return [p.text("#score-chip"), p.text("#feedback"), p.$("#feedback").className] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["Score 0", "উফ! ঠিক উত্তর: \"object\"। array আসলে এক রকম object; array কিনা জানতে Array.isArray()।", "feedback bad"], "Level 3 · ভুল চাপলে → আশা ছিল [\"Score 0\", \"উফ! ঠিক উত্তর: \\\"object\\\"। array আসলে এক রকম object; array কিনা জানতে Array.isArray()।\", \"feedback bad\"]");
});
test("[l20/project-quiz] page: Level 3 · পরের প্রশ্ন", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#start"); p.$$("#options .option")[1].click(); p.click("#next"); return [p.text("#q-text"), p.text("#progress-text"), p.$("#next").hidden, p.$("#feedback").textContent, p.$("#progress-bar").style.width] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["[10, 9, 1].sort() কী দেয়?", "প্রশ্ন 2/8", true, "", "12.5%"], "Level 3 · পরের প্রশ্ন → আশা ছিল [\"[10, 9, 1].sort() কী দেয়?\", \"প্রশ্ন 2/8\", true, \"\", \"12.5%\"]");
});
test("[l20/project-quiz] page: Level 4 · 6টা ঠিক", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#start"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[2].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[2].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); return [[p.$("#start-screen").hidden, p.$("#question-screen").hidden, p.$("#result-screen").hidden], p.text("#final-score"), p.text("#result-title"), p.text("#result-msg"), p.$(".medal-ring").style.getPropertyValue("--p"), p.$("#quiz").classList.contains("celebrate")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [[true, true, false], "6/8", "দারুণ! 🎉", "8টার মধ্যে 6টা ঠিক (75%)।", "75", true], "Level 4 · 6টা ঠিক → আশা ছিল [[true, true, false], \"6/8\", \"দারুণ! 🎉\", \"8টার মধ্যে 6টা ঠিক (75%)।\", \"75\", true]");
});
test("[l20/project-quiz] page: Level 4 · সব ঠিক", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#start"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[2].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[2].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); return [p.text("#result-title"), p.$("#quiz").classList.contains("celebrate")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["নিখুঁত! 🏆", true], "Level 4 · সব ঠিক → আশা ছিল [\"নিখুঁত! 🏆\", true]");
});
test("[l20/project-quiz] page: Level 4 · একটাও না", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#start"); p.$$("#options .option")[0].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); return [p.text("#final-score"), p.text("#result-title"), p.$("#quiz").classList.contains("celebrate")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["0/8", "আবার চেষ্টা করো 🌱", false], "Level 4 · একটাও না → আশা ছিল [\"0/8\", \"আবার চেষ্টা করো 🌱\", false]");
});
test("[l20/project-quiz] page: Level 5 · প্রথমবার 6 পেলে", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#start"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[2].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[2].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); return [p.text("#best"), p.$("#best").classList.contains("record"), p.window.localStorage.getItem("quiz-best")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["নতুন রেকর্ড! সেরা: 6/8 🎉", true, "6"], "Level 5 · প্রথমবার 6 পেলে → আশা ছিল [\"নতুন রেকর্ড! সেরা: 6/8 🎉\", true, \"6\"]");
});
test("[l20/project-quiz] page: Level 5 · আগের সেরা 7, এবার 6", async () => {
  const p = await openPage(__dirname, { storage: { "quiz-best": "7" } });
  let v;
  try {
    v = await (async () => { p.click("#start"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[2].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[2].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); return [p.text("#best"), p.$("#best").classList.contains("record"), p.window.localStorage.getItem("quiz-best")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["সেরা: 7/8", false, "7"], "Level 5 · আগের সেরা 7, এবার 6 → আশা ছিল [\"সেরা: 7/8\", false, \"7\"]");
});
test("[l20/project-quiz] page: আবার খেলি", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#start"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[2].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[2].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[1].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); p.$$("#options .option")[0].click(); p.click("#next"); p.click("#restart"); return [[p.$("#start-screen").hidden, p.$("#question-screen").hidden, p.$("#result-screen").hidden], p.text("#score-chip"), p.text("#progress-text")] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [[true, false, true], "Score 0", "প্রশ্ন 1/8"], "আবার খেলি → আশা ছিল [[true, false, true], \"Score 0\", \"প্রশ্ন 1/8\"]");
});
