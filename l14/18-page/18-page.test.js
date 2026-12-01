const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/18-page] ফল: page([1, 2, 3, 4, 5, 6, 7], 1)", () => {
  assert.strictEqual(evalIn(F("page.js"), "JSON.stringify(page([1, 2, 3, 4, 5, 6, 7], 1))").value, "[1,2,3]", "`JSON.stringify(page([1, 2, 3, 4, 5, 6, 7], 1))` → আশা ছিল \"[1,2,3]\"");
});
test("[l14/18-page] ফল: page([1, 2, 3, 4, 5, 6, 7], 3)", () => {
  assert.strictEqual(evalIn(F("page.js"), "JSON.stringify(page([1, 2, 3, 4, 5, 6, 7], 3))").value, "[7]", "`JSON.stringify(page([1, 2, 3, 4, 5, 6, 7], 3))` → আশা ছিল \"[7]\"");
});
test("[l14/18-page] ফল: page([1, 2, 3, 4, 5, 6, 7], 2, 2)", () => {
  assert.strictEqual(evalIn(F("page.js"), "JSON.stringify(page([1, 2, 3, 4, 5, 6, 7], 2, 2))").value, "[3,4]", "`JSON.stringify(page([1, 2, 3, 4, 5, 6, 7], 2, 2))` → আশা ছিল \"[3,4]\"");
});
test("[l14/18-page] ফল: page([1, 2], 5)", () => {
  assert.strictEqual(evalIn(F("page.js"), "JSON.stringify(page([1, 2], 5))").value, "[]", "`JSON.stringify(page([1, 2], 5))` → আশা ছিল \"[]\"");
});
test("[l14/18-page] ফল: (() => { const a = [1, 2, 3, 4]; page(a, 1); return a.length; })()", () => {
  assert.strictEqual(evalIn(F("page.js"), "(() => { const a = [1, 2, 3, 4]; page(a, 1); return a.length; })()").value, 4, "`(() => { const a = [1, 2, 3, 4]; page(a, 1); return a.length; })()` → আশা ছিল 4");
});
