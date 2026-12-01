const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/21-parse] ফল: parseList(\"চাল,ডাল,তেল\")", () => {
  assert.strictEqual(evalIn(F("parse.js"), "JSON.stringify(parseList(\"চাল,ডাল,তেল\"))").value, "[\"চাল\",\"ডাল\",\"তেল\"]", "`JSON.stringify(parseList(\"চাল,ডাল,তেল\"))` → আশা ছিল \"[\\\"চাল\\\",\\\"ডাল\\\",\\\"তেল\\\"]\"");
});
test("[l14/21-parse] ফল: parseList(\" চাল,, ডাল , \")", () => {
  assert.strictEqual(evalIn(F("parse.js"), "JSON.stringify(parseList(\" চাল,, ডাল , \"))").value, "[\"চাল\",\"ডাল\"]", "`JSON.stringify(parseList(\" চাল,, ডাল , \"))` → আশা ছিল \"[\\\"চাল\\\",\\\"ডাল\\\"]\"");
});
test("[l14/21-parse] ফল: parseList(\"\")", () => {
  assert.strictEqual(evalIn(F("parse.js"), "JSON.stringify(parseList(\"\"))").value, "[]", "`JSON.stringify(parseList(\"\"))` → আশা ছিল \"[]\"");
});
test("[l14/21-parse] ফল: parseList(\"একটা\")", () => {
  assert.strictEqual(evalIn(F("parse.js"), "JSON.stringify(parseList(\"একটা\"))").value, "[\"একটা\"]", "`JSON.stringify(parseList(\"একটা\"))` → আশা ছিল \"[\\\"একটা\\\"]\"");
});
