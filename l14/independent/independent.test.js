const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/independent] ফল: parseOrders(\" নীলা, সুমি,, নীলা , রাকিব\")", () => {
  assert.strictEqual(evalIn(F("board.js"), "JSON.stringify(parseOrders(\" নীলা, সুমি,, নীলা , রাকিব\"))").value, "[\"নীলা\",\"সুমি\",\"রাকিব\"]", "`JSON.stringify(parseOrders(\" নীলা, সুমি,, নীলা , রাকিব\"))` → আশা ছিল \"[\\\"নীলা\\\",\\\"সুমি\\\",\\\"রাকিব\\\"]\"");
});
test("[l14/independent] ফল: parseOrders(\"\")", () => {
  assert.strictEqual(evalIn(F("board.js"), "JSON.stringify(parseOrders(\"\"))").value, "[]", "`JSON.stringify(parseOrders(\"\"))` → আশা ছিল \"[]\"");
});
test("[l14/independent] ফল: takeNext(a), যেখানে a = [\"নীলা\", \"সুমি\"]", () => {
  assert.strictEqual(evalIn(F("board.js"), "(() => { const a = [\"নীলা\", \"সুমি\"]; const r = takeNext(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"এখন: নীলা\",[\"সুমি\"]]", "`(() => { const a = [\"নীলা\", \"সুমি\"]; const r = takeNext(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"এখন: নীলা\\\",[\\\"সুমি\\\"]]\"");
});
test("[l14/independent] ফল: takeNext(a), যেখানে a = []", () => {
  assert.strictEqual(evalIn(F("board.js"), "(() => { const a = []; const r = takeNext(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"কেউ অপেক্ষায় নেই\",[]]", "`(() => { const a = []; const r = takeNext(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"কেউ অপেক্ষায় নেই\\\",[]]\"");
});
test("[l14/independent] ফল: summary([\"নীলা\", \"সুমি\", \"রাকিব\"])", () => {
  assert.strictEqual(evalIn(F("board.js"), "JSON.stringify(summary([\"নীলা\", \"সুমি\", \"রাকিব\"]))").value, "\"3 জন অপেক্ষায়: নীলা, সুমি, রাকিব\"", "`JSON.stringify(summary([\"নীলা\", \"সুমি\", \"রাকিব\"]))` → আশা ছিল \"\\\"3 জন অপেক্ষায়: নীলা, সুমি, রাকিব\\\"\"");
});
test("[l14/independent] ফল: summary([])", () => {
  assert.strictEqual(evalIn(F("board.js"), "JSON.stringify(summary([]))").value, "\"কেউ অপেক্ষায় নেই\"", "`JSON.stringify(summary([]))` → আশা ছিল \"\\\"কেউ অপেক্ষায় নেই\\\"\"");
});
test("[l14/independent] ফল: withVip(a, \"রাকিব\"), যেখানে a = [\"নীলা\", \"সুমি\", \"রাকিব\"]", () => {
  assert.strictEqual(evalIn(F("board.js"), "(() => { const a = [\"নীলা\", \"সুমি\", \"রাকিব\"]; const r = withVip(a, \"রাকিব\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[\"রাকিব\",\"নীলা\",\"সুমি\"],[\"নীলা\",\"সুমি\",\"রাকিব\"]]", "`(() => { const a = [\"নীলা\", \"সুমি\", \"রাকিব\"]; const r = withVip(a, \"রাকিব\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[\\\"রাকিব\\\",\\\"নীলা\\\",\\\"সুমি\\\"],[\\\"নীলা\\\",\\\"সুমি\\\",\\\"রাকিব\\\"]]\"");
});
test("[l14/independent] ফল: withVip(a, \"মিম\"), যেখানে a = [\"নীলা\"]", () => {
  assert.strictEqual(evalIn(F("board.js"), "(() => { const a = [\"নীলা\"]; const r = withVip(a, \"মিম\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[\"মিম\",\"নীলা\"],[\"নীলা\"]]", "`(() => { const a = [\"নীলা\"]; const r = withVip(a, \"মিম\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[\\\"মিম\\\",\\\"নীলা\\\"],[\\\"নীলা\\\"]]\"");
});
