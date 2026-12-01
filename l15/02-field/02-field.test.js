const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/02-field] ফল: getField({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": f", () => {
  assert.strictEqual(evalIn(F("field.js"), "JSON.stringify(getField({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, \"priority\"))").value, "\"high\"", "`JSON.stringify(getField({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, \"priority\"))` → আশা ছিল \"\\\"high\\\"\"");
});
test("[l15/02-field] ফল: getField({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": f", () => {
  assert.strictEqual(evalIn(F("field.js"), "JSON.stringify(getField({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, \"title\"))").value, "\"বাজার করা\"", "`JSON.stringify(getField({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, \"title\"))` → আশা ছিল \"\\\"বাজার করা\\\"\"");
});
test("[l15/02-field] ফল: getField({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": f", () => {
  assert.strictEqual(evalIn(F("field.js"), "JSON.stringify(getField({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, \"price\"))").value, "\"এমন ঘর নেই\"", "`JSON.stringify(getField({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}, \"price\"))` → আশা ছিল \"\\\"এমন ঘর নেই\\\"\"");
});
test("[l15/02-field] ফল: getField({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": tr", () => {
  assert.strictEqual(evalIn(F("field.js"), "JSON.stringify(getField({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, \"done\"))").value, "true", "`JSON.stringify(getField({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}, \"done\"))` → আশা ছিল \"true\"");
});
test("[l15/02-field] code-এর নিয়ম: নাম variable-এ, তাই task[field] লেখো।", () => {
  assert.match(source(F("field.js")), /\[\s*field\s*\]/, "নাম variable-এ, তাই task[field] লেখো।");
});
