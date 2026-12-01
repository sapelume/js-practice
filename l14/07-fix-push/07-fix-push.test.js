const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/07-fix-push] ফল: addAll([\"ক\"], \"খ\", \"গ\")", () => {
  assert.strictEqual(evalIn(F("fixpush.js"), "JSON.stringify(addAll([\"ক\"], \"খ\", \"গ\"))").value, "[\"ক\",\"খ\",\"গ\"]", "`JSON.stringify(addAll([\"ক\"], \"খ\", \"গ\"))` → আশা ছিল \"[\\\"ক\\\",\\\"খ\\\",\\\"গ\\\"]\"");
});
test("[l14/07-fix-push] ফল: addAll([], 1, 2)", () => {
  assert.strictEqual(evalIn(F("fixpush.js"), "JSON.stringify(addAll([], 1, 2))").value, "[1,2]", "`JSON.stringify(addAll([], 1, 2))` → আশা ছিল \"[1,2]\"");
});
