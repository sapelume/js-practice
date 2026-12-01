const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/05-queue] ফল: addOrder(a, \"সুমি\"), যেখানে a = [\"নীলা\"]", () => {
  assert.strictEqual(evalIn(F("queue.js"), "(() => { const a = [\"নীলা\"]; const r = addOrder(a, \"সুমি\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[2,[\"নীলা\",\"সুমি\"]]", "`(() => { const a = [\"নীলা\"]; const r = addOrder(a, \"সুমি\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[2,[\\\"নীলা\\\",\\\"সুমি\\\"]]\"");
});
test("[l14/05-queue] ফল: serveNext(a), যেখানে a = [\"নীলা\", \"সুমি\"]", () => {
  assert.strictEqual(evalIn(F("queue.js"), "(() => { const a = [\"নীলা\", \"সুমি\"]; const r = serveNext(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"নীলা\",[\"সুমি\"]]", "`(() => { const a = [\"নীলা\", \"সুমি\"]; const r = serveNext(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"নীলা\\\",[\\\"সুমি\\\"]]\"");
});
test("[l14/05-queue] ফল: serveNext(a), যেখানে a = []", () => {
  assert.strictEqual(evalIn(F("queue.js"), "(() => { const a = []; const r = serveNext(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"লাইনে কেউ নেই\",[]]", "`(() => { const a = []; const r = serveNext(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"লাইনে কেউ নেই\\\",[]]\"");
});
test("[l14/05-queue] ফল: addOrder(a, \"রাকিব\"), যেখানে a = []", () => {
  assert.strictEqual(evalIn(F("queue.js"), "(() => { const a = []; const r = addOrder(a, \"রাকিব\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[1,[\"রাকিব\"]]", "`(() => { const a = []; const r = addOrder(a, \"রাকিব\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[1,[\\\"রাকিব\\\"]]\"");
});
