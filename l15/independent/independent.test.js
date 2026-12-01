const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/independent] ফল: parseStock(\"{\\\"চাল\\\": 12, \\\"ডাল\\\": 3, \\\"তেল\\\": 0, \\\"ডিম\\\": 30}\")", () => {
  assert.strictEqual(evalIn(F("stock.js"), "JSON.stringify(parseStock(\"{\\\"চাল\\\": 12, \\\"ডাল\\\": 3, \\\"তেল\\\": 0, \\\"ডিম\\\": 30}\"))").value, "{\"চাল\":12,\"ডাল\":3,\"তেল\":0,\"ডিম\":30}", "`JSON.stringify(parseStock(\"{\\\"চাল\\\": 12, \\\"ডাল\\\": 3, \\\"তেল\\\": 0, \\\"ডিম\\\": 30}\"))` → আশা ছিল \"{\\\"চাল\\\":12,\\\"ডাল\\\":3,\\\"তেল\\\":0,\\\"ডিম\\\":30}\"");
});
test("[l15/independent] ফল: restock(a, \"চাল\", 5), যেখানে a = {\"চাল\": 12}", () => {
  assert.strictEqual(evalIn(F("stock.js"), "(() => { const a = {\"চাল\": 12}; const r = restock(a, \"চাল\", 5); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"চাল\":17},{\"চাল\":12}]", "`(() => { const a = {\"চাল\": 12}; const r = restock(a, \"চাল\", 5); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"চাল\\\":17},{\\\"চাল\\\":12}]\"");
});
test("[l15/independent] ফল: restock(a, \"লবণ\", 2), যেখানে a = {\"চাল\": 12}", () => {
  assert.strictEqual(evalIn(F("stock.js"), "(() => { const a = {\"চাল\": 12}; const r = restock(a, \"লবণ\", 2); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"চাল\":12,\"লবণ\":2},{\"চাল\":12}]", "`(() => { const a = {\"চাল\": 12}; const r = restock(a, \"লবণ\", 2); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"চাল\\\":12,\\\"লবণ\\\":2},{\\\"চাল\\\":12}]\"");
});
test("[l15/independent] ফল: restock({\"চাল\": 12}, \"চাল\", 0)", () => {
  assert.strictEqual(evalIn(F("stock.js"), "JSON.stringify(restock({\"চাল\": 12}, \"চাল\", 0))").value, "\"পরিমাণ ঠিক নয়\"", "`JSON.stringify(restock({\"চাল\": 12}, \"চাল\", 0))` → আশা ছিল \"\\\"পরিমাণ ঠিক নয়\\\"\"");
});
test("[l15/independent] ফল: lowItems({\"চাল\": 12, \"ডাল\": 3, \"তেল\": 0, \"ডিম\": 30}, 5)", () => {
  assert.strictEqual(evalIn(F("stock.js"), "JSON.stringify(lowItems({\"চাল\": 12, \"ডাল\": 3, \"তেল\": 0, \"ডিম\": 30}, 5))").value, "[\"ডাল\",\"তেল\"]", "`JSON.stringify(lowItems({\"চাল\": 12, \"ডাল\": 3, \"তেল\": 0, \"ডিম\": 30}, 5))` → আশা ছিল \"[\\\"ডাল\\\",\\\"তেল\\\"]\"");
});
test("[l15/independent] ফল: lowItems({}, 5)", () => {
  assert.strictEqual(evalIn(F("stock.js"), "JSON.stringify(lowItems({}, 5))").value, "[]", "`JSON.stringify(lowItems({}, 5))` → আশা ছিল \"[]\"");
});
test("[l15/independent] ফল: summary({\"চাল\": 12, \"ডাল\": 3, \"তেল\": 0, \"ডিম\": 30})", () => {
  assert.strictEqual(evalIn(F("stock.js"), "JSON.stringify(summary({\"চাল\": 12, \"ডাল\": 3, \"তেল\": 0, \"ডিম\": 30}))").value, "\"4টা জিনিস, মোট 45 একক\"", "`JSON.stringify(summary({\"চাল\": 12, \"ডাল\": 3, \"তেল\": 0, \"ডিম\": 30}))` → আশা ছিল \"\\\"4টা জিনিস, মোট 45 একক\\\"\"");
});
test("[l15/independent] ফল: summary({})", () => {
  assert.strictEqual(evalIn(F("stock.js"), "JSON.stringify(summary({}))").value, "\"মজুদ খালি\"", "`JSON.stringify(summary({}))` → আশা ছিল \"\\\"মজুদ খালি\\\"\"");
});
