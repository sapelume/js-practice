const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/04-count-if] ফল: countIf([5, 12, 30, 7], (x) => x > 10)", () => {
  assert.strictEqual(evalIn(F("countif.js"), "countIf([5, 12, 30, 7], (x) => x > 10)").value, 2, "`countIf([5, 12, 30, 7], (x) => x > 10)` → আশা ছিল 2");
});
test("[l16/04-count-if] ফল: countIf([\"নীলা\", \"সুমি\", \"নাসির\"], (s) => s.startsWith(\"ন\"))", () => {
  assert.strictEqual(evalIn(F("countif.js"), "countIf([\"নীলা\", \"সুমি\", \"নাসির\"], (s) => s.startsWith(\"ন\"))").value, 2, "`countIf([\"নীলা\", \"সুমি\", \"নাসির\"], (s) => s.startsWith(\"ন\"))` → আশা ছিল 2");
});
test("[l16/04-count-if] ফল: countIf([], (x) => true)", () => {
  assert.strictEqual(evalIn(F("countif.js"), "countIf([], (x) => true)").value, 0, "`countIf([], (x) => true)` → আশা ছিল 0");
});
