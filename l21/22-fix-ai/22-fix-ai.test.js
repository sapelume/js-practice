const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/22-fix-ai] ফল: uniqueTags(\"বাজার #home #urgent\")", () => {
  assert.strictEqual(evalIn(F("tags.js"), "JSON.stringify(uniqueTags(\"বাজার #home #urgent\"))").value, "[\"#home\",\"#urgent\"]", "`JSON.stringify(uniqueTags(\"বাজার #home #urgent\"))` → আশা ছিল \"[\\\"#home\\\",\\\"#urgent\\\"]\"");
});
test("[l21/22-fix-ai] ফল: uniqueTags(\"#Work report #work\")", () => {
  assert.strictEqual(evalIn(F("tags.js"), "JSON.stringify(uniqueTags(\"#Work report #work\"))").value, "[\"#work\"]", "`JSON.stringify(uniqueTags(\"#Work report #work\"))` → আশা ছিল \"[\\\"#work\\\"]\"");
});
test("[l21/22-fix-ai] ফল: uniqueTags(\"(#urgent) কেনা #বাজার,\")", () => {
  assert.strictEqual(evalIn(F("tags.js"), "JSON.stringify(uniqueTags(\"(#urgent) কেনা #বাজার,\"))").value, "[\"#urgent\",\"#বাজার\"]", "`JSON.stringify(uniqueTags(\"(#urgent) কেনা #বাজার,\"))` → আশা ছিল \"[\\\"#urgent\\\",\\\"#বাজার\\\"]\"");
});
test("[l21/22-fix-ai] ফল: uniqueTags(\"শুধু লেখা\")", () => {
  assert.strictEqual(evalIn(F("tags.js"), "JSON.stringify(uniqueTags(\"শুধু লেখা\"))").value, "[]", "`JSON.stringify(uniqueTags(\"শুধু লেখা\"))` → আশা ছিল \"[]\"");
});
test("[l21/22-fix-ai] ফল: uniqueTags(\"#a #b #A #c_1\")", () => {
  assert.strictEqual(evalIn(F("tags.js"), "JSON.stringify(uniqueTags(\"#a #b #A #c_1\"))").value, "[\"#a\",\"#b\",\"#c_1\"]", "`JSON.stringify(uniqueTags(\"#a #b #A #c_1\"))` → আশা ছিল \"[\\\"#a\\\",\\\"#b\\\",\\\"#c_1\\\"]\"");
});
