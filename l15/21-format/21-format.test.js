const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/21-format] ফল: formatTask({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\":", () => {
  assert.strictEqual(evalIn(F("format.js"), "JSON.stringify(formatTask({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}))").value, "\"☐ বাজার করা (high)\"", "`JSON.stringify(formatTask({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false}))` → আশা ছিল \"\\\"☐ বাজার করা (high)\\\"\"");
});
test("[l15/21-format] ফল: formatTask({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": ", () => {
  assert.strictEqual(evalIn(F("format.js"), "JSON.stringify(formatTask({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}))").value, "\"☑ রান্না (medium)\"", "`JSON.stringify(formatTask({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true}))` → আশা ছিল \"\\\"☑ রান্না (medium)\\\"\"");
});
test("[l15/21-format] ফল: formatTask({\"title\": \"ঘর গোছানো\", \"done\": false})", () => {
  assert.strictEqual(evalIn(F("format.js"), "JSON.stringify(formatTask({\"title\": \"ঘর গোছানো\", \"done\": false}))").value, "\"☐ ঘর গোছানো (medium)\"", "`JSON.stringify(formatTask({\"title\": \"ঘর গোছানো\", \"done\": false}))` → আশা ছিল \"\\\"☐ ঘর গোছানো (medium)\\\"\"");
});
test("[l15/21-format] code-এর নিয়ম: parameter-এই { … } দিয়ে destructuring ক", () => {
  assert.match(source(F("format.js")), /formatTask\s*\(\s*\{/, "parameter-এই { … } দিয়ে destructuring করো।");
});
