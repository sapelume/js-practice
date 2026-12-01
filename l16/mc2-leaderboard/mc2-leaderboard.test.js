const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/mc2-leaderboard] ফল: leaderboard([{\"name\": \"সুমি\", \"xp\": 210}, {\"name\": \"নীলা\", \"xp\": 320},", () => {
  assert.strictEqual(evalIn(F("leaderboard.js"), "JSON.stringify(leaderboard([{\"name\": \"সুমি\", \"xp\": 210}, {\"name\": \"নীলা\", \"xp\": 320}, {\"name\": \"রাকিব\", \"xp\": 210}]))").value, "[\"1. নীলা — 320 XP\",\"2. রাকিব — 210 XP\",\"3. সুমি — 210 XP\"]", "`JSON.stringify(leaderboard([{\"name\": \"সুমি\", \"xp\": 210}, {\"name\": \"নীলা\", \"xp\": 320}, {\"name\": \"রাকিব\", \"xp\": 210}]))` → আশা ছিল \"[\\\"1. নীলা — 320 XP\\\",\\\"2. রাকিব — 210 XP\\\",\\\"3. সুমি — 210 XP\\\"]\"");
});
test("[l16/mc2-leaderboard] ফল: leaderboard([])", () => {
  assert.strictEqual(evalIn(F("leaderboard.js"), "JSON.stringify(leaderboard([]))").value, "[]", "`JSON.stringify(leaderboard([]))` → আশা ছিল \"[]\"");
});
test("[l16/mc2-leaderboard] ফল: leaderboard(a), যেখানে a = [{\"name\": \"ক\", \"xp\": 1}, {\"name\": \"খ\", \"xp\"", () => {
  assert.strictEqual(evalIn(F("leaderboard.js"), "(() => { const a = [{\"name\": \"ক\", \"xp\": 1}, {\"name\": \"খ\", \"xp\": 5}]; const r = leaderboard(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[\"1. খ — 5 XP\",\"2. ক — 1 XP\"],[{\"name\":\"ক\",\"xp\":1},{\"name\":\"খ\",\"xp\":5}]]", "`(() => { const a = [{\"name\": \"ক\", \"xp\": 1}, {\"name\": \"খ\", \"xp\": 5}]; const r = leaderboard(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[\\\"1. খ — 5 XP\\\",\\\"2. ক — 1 XP\\\"],[{\\\"name\\\":\\\"ক\\\",\\\"xp\\\":1},{\\\"name\\\":\\\"খ\\\",\\\"xp\\\":5}]]\"");
});
