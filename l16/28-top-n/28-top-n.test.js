const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/28-top-n] ফল: topItems([{\"name\": \"খিচুড়ি\", \"sold\": 25}, {\"name\": \"বিরিয়ানি\", \"sold", () => {
  assert.strictEqual(evalIn(F("topn.js"), "JSON.stringify(topItems([{\"name\": \"খিচুড়ি\", \"sold\": 25}, {\"name\": \"বিরিয়ানি\", \"sold\": 40}, {\"name\": \"ডাল\", \"sold\": 25}, {\"name\": \"ভাত\", \"sold\": 10}], 3))").value, "[\"বিরিয়ানি (40)\",\"খিচুড়ি (25)\",\"ডাল (25)\"]", "`JSON.stringify(topItems([{\"name\": \"খিচুড়ি\", \"sold\": 25}, {\"name\": \"বিরিয়ানি\", \"sold\": 40}, {\"name\": \"ডাল\", \"sold\": 25}, {\"name\": \"ভাত\", \"sold\": 10}], 3))` → আশা ছিল \"[\\\"বিরিয়ানি (40)\\\",\\\"খিচুড়ি (25)\\\",\\\"ডাল (25)\\\"]\"");
});
test("[l16/28-top-n] ফল: topItems([{\"name\": \"ভাত\", \"sold\": 10}], 5)", () => {
  assert.strictEqual(evalIn(F("topn.js"), "JSON.stringify(topItems([{\"name\": \"ভাত\", \"sold\": 10}], 5))").value, "[\"ভাত (10)\"]", "`JSON.stringify(topItems([{\"name\": \"ভাত\", \"sold\": 10}], 5))` → আশা ছিল \"[\\\"ভাত (10)\\\"]\"");
});
test("[l16/28-top-n] ফল: topItems(a, 1), যেখানে a = [{\"name\": \"ক\", \"sold\": 1}, {\"name\": \"খ\", \"s", () => {
  assert.strictEqual(evalIn(F("topn.js"), "(() => { const a = [{\"name\": \"ক\", \"sold\": 1}, {\"name\": \"খ\", \"sold\": 2}]; const r = topItems(a, 1); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[\"খ (2)\"],[{\"name\":\"ক\",\"sold\":1},{\"name\":\"খ\",\"sold\":2}]]", "`(() => { const a = [{\"name\": \"ক\", \"sold\": 1}, {\"name\": \"খ\", \"sold\": 2}]; const r = topItems(a, 1); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[\\\"খ (2)\\\"],[{\\\"name\\\":\\\"ক\\\",\\\"sold\\\":1},{\\\"name\\\":\\\"খ\\\",\\\"sold\\\":2}]]\"");
});
