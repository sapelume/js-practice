const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/28-merge] ফল: mergeLists([\"ক\", \"খ\"], [\"খ\", \"গ\"])", () => {
  assert.strictEqual(evalIn(F("merge.js"), "JSON.stringify(mergeLists([\"ক\", \"খ\"], [\"খ\", \"গ\"]))").value, "[\"ক\",\"খ\",\"গ\"]", "`JSON.stringify(mergeLists([\"ক\", \"খ\"], [\"খ\", \"গ\"]))` → আশা ছিল \"[\\\"ক\\\",\\\"খ\\\",\\\"গ\\\"]\"");
});
test("[l14/28-merge] ফল: mergeLists([], [\"ক\"])", () => {
  assert.strictEqual(evalIn(F("merge.js"), "JSON.stringify(mergeLists([], [\"ক\"]))").value, "[\"ক\"]", "`JSON.stringify(mergeLists([], [\"ক\"]))` → আশা ছিল \"[\\\"ক\\\"]\"");
});
test("[l14/28-merge] ফল: mergeLists([\"ক\"], [])", () => {
  assert.strictEqual(evalIn(F("merge.js"), "JSON.stringify(mergeLists([\"ক\"], []))").value, "[\"ক\"]", "`JSON.stringify(mergeLists([\"ক\"], []))` → আশা ছিল \"[\\\"ক\\\"]\"");
});
test("[l14/28-merge] ফল: (() => { const a = ['ক']; const b = ['খ']; mergeLists(a, b); return a.", () => {
  assert.strictEqual(evalIn(F("merge.js"), "(() => { const a = ['ক']; const b = ['খ']; mergeLists(a, b); return a.length + b.length; })()").value, 2, "`(() => { const a = ['ক']; const b = ['খ']; mergeLists(a, b); return a.length + b.length; })()` → আশা ছিল 2");
});
test("[l14/28-merge] ফল: (() => { const a = ['ক']; return mergeLists(a, []) === a; })()", () => {
  assert.strictEqual(evalIn(F("merge.js"), "(() => { const a = ['ক']; return mergeLists(a, []) === a; })()").value, false, "`(() => { const a = ['ক']; return mergeLists(a, []) === a; })()` → আশা ছিল false");
});
