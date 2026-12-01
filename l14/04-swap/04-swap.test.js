const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/04-swap] ফল: swapEnds([1, 2, 3, 4])", () => {
  assert.strictEqual(evalIn(F("swap.js"), "JSON.stringify(swapEnds([1, 2, 3, 4]))").value, "[4,2,3,1]", "`JSON.stringify(swapEnds([1, 2, 3, 4]))` → আশা ছিল \"[4,2,3,1]\"");
});
test("[l14/04-swap] ফল: swapEnds([\"ক\", \"খ\"])", () => {
  assert.strictEqual(evalIn(F("swap.js"), "JSON.stringify(swapEnds([\"ক\", \"খ\"]))").value, "[\"খ\",\"ক\"]", "`JSON.stringify(swapEnds([\"ক\", \"খ\"]))` → আশা ছিল \"[\\\"খ\\\",\\\"ক\\\"]\"");
});
test("[l14/04-swap] ফল: swapEnds([7])", () => {
  assert.strictEqual(evalIn(F("swap.js"), "JSON.stringify(swapEnds([7]))").value, "[7]", "`JSON.stringify(swapEnds([7]))` → আশা ছিল \"[7]\"");
});
test("[l14/04-swap] ফল: swapEnds([])", () => {
  assert.strictEqual(evalIn(F("swap.js"), "JSON.stringify(swapEnds([]))").value, "[]", "`JSON.stringify(swapEnds([]))` → আশা ছিল \"[]\"");
});
