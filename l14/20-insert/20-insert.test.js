const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/20-insert] ফল: insertAt([\"ক\", \"গ\"], 1, \"খ\")", () => {
  assert.strictEqual(evalIn(F("insert.js"), "JSON.stringify(insertAt([\"ক\", \"গ\"], 1, \"খ\"))").value, "[\"ক\",\"খ\",\"গ\"]", "`JSON.stringify(insertAt([\"ক\", \"গ\"], 1, \"খ\"))` → আশা ছিল \"[\\\"ক\\\",\\\"খ\\\",\\\"গ\\\"]\"");
});
test("[l14/20-insert] ফল: insertAt([\"ক\"], 0, \"শূন্য\")", () => {
  assert.strictEqual(evalIn(F("insert.js"), "JSON.stringify(insertAt([\"ক\"], 0, \"শূন্য\"))").value, "[\"শূন্য\",\"ক\"]", "`JSON.stringify(insertAt([\"ক\"], 0, \"শূন্য\"))` → আশা ছিল \"[\\\"শূন্য\\\",\\\"ক\\\"]\"");
});
test("[l14/20-insert] ফল: insertAt([\"ক\"], 9, \"শেষ\")", () => {
  assert.strictEqual(evalIn(F("insert.js"), "JSON.stringify(insertAt([\"ক\"], 9, \"শেষ\"))").value, "[\"ক\",\"শেষ\"]", "`JSON.stringify(insertAt([\"ক\"], 9, \"শেষ\"))` → আশা ছিল \"[\\\"ক\\\",\\\"শেষ\\\"]\"");
});
test("[l14/20-insert] ফল: (() => { const a = ['ক']; insertAt(a, 0, 'খ'); return a.length; })()", () => {
  assert.strictEqual(evalIn(F("insert.js"), "(() => { const a = ['ক']; insertAt(a, 0, 'খ'); return a.length; })()").value, 1, "`(() => { const a = ['ক']; insertAt(a, 0, 'খ'); return a.length; })()` → আশা ছিল 1");
});
