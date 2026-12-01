const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/32-fix-json] ফল: loadTask()", () => {
  assert.strictEqual(evalIn(F("fixjson.js"), "JSON.stringify(loadTask())").value, "{\"title\":\"বাজার\",\"done\":false,\"priority\":\"high\"}", "`JSON.stringify(loadTask())` → আশা ছিল \"{\\\"title\\\":\\\"বাজার\\\",\\\"done\\\":false,\\\"priority\\\":\\\"high\\\"}\"");
});
