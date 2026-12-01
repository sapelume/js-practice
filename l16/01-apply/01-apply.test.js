const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/01-apply] ফল: applyToAll([1, 2, 3], double)", () => {
  assert.strictEqual(evalIn(F("apply.js"), "JSON.stringify(applyToAll([1, 2, 3], double))").value, "[2,4,6]", "`JSON.stringify(applyToAll([1, 2, 3], double))` → আশা ছিল \"[2,4,6]\"");
});
test("[l16/01-apply] ফল: applyToAll([100, 250], addVat)", () => {
  assert.strictEqual(evalIn(F("apply.js"), "JSON.stringify(applyToAll([100, 250], addVat))").value, "[105,263]", "`JSON.stringify(applyToAll([100, 250], addVat))` → আশা ছিল \"[105,263]\"");
});
test("[l16/01-apply] ফল: applyToAll([\"ক\", \"খ\"], (s) => s + \"!\")", () => {
  assert.strictEqual(evalIn(F("apply.js"), "JSON.stringify(applyToAll([\"ক\", \"খ\"], (s) => s + \"!\"))").value, "[\"ক!\",\"খ!\"]", "`JSON.stringify(applyToAll([\"ক\", \"খ\"], (s) => s + \"!\"))` → আশা ছিল \"[\\\"ক!\\\",\\\"খ!\\\"]\"");
});
test("[l16/01-apply] ফল: ডাকার পর আসল a = [5, 6]", () => {
  assert.strictEqual(evalIn(F("apply.js"), "(() => { const a = [5, 6]; applyToAll(a, double); return JSON.stringify(a); })()").value, "[5,6]", "`(() => { const a = [5, 6]; applyToAll(a, double); return JSON.stringify(a); })()` → আশা ছিল \"[5,6]\"");
});
