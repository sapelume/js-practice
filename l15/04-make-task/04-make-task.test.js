const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/04-make-task] ফল: makeTask(\"বাজার\", \"high\")", () => {
  assert.strictEqual(evalIn(F("maketask.js"), "JSON.stringify(makeTask(\"বাজার\", \"high\"))").value, "{\"title\":\"বাজার\",\"priority\":\"high\",\"done\":false}", "`JSON.stringify(makeTask(\"বাজার\", \"high\"))` → আশা ছিল \"{\\\"title\\\":\\\"বাজার\\\",\\\"priority\\\":\\\"high\\\",\\\"done\\\":false}\"");
});
test("[l15/04-make-task] ফল: makeTask(\"  রান্না  \")", () => {
  assert.strictEqual(evalIn(F("maketask.js"), "JSON.stringify(makeTask(\"  রান্না  \"))").value, "{\"title\":\"রান্না\",\"priority\":\"medium\",\"done\":false}", "`JSON.stringify(makeTask(\"  রান্না  \"))` → আশা ছিল \"{\\\"title\\\":\\\"রান্না\\\",\\\"priority\\\":\\\"medium\\\",\\\"done\\\":false}\"");
});
test("[l15/04-make-task] ফল: makeTask(\"হিসাব\", \"low\")", () => {
  assert.strictEqual(evalIn(F("maketask.js"), "JSON.stringify(makeTask(\"হিসাব\", \"low\"))").value, "{\"title\":\"হিসাব\",\"priority\":\"low\",\"done\":false}", "`JSON.stringify(makeTask(\"হিসাব\", \"low\"))` → আশা ছিল \"{\\\"title\\\":\\\"হিসাব\\\",\\\"priority\\\":\\\"low\\\",\\\"done\\\":false}\"");
});
