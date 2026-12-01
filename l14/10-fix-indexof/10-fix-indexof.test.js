const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/10-fix-indexof] ফল: isRegistered([\"নীলা\", \"সুমি\"], \"নীলা\")", () => {
  assert.strictEqual(evalIn(F("firstok.js"), "JSON.stringify(isRegistered([\"নীলা\", \"সুমি\"], \"নীলা\"))").value, "\"নিবন্ধিত\"", "`JSON.stringify(isRegistered([\"নীলা\", \"সুমি\"], \"নীলা\"))` → আশা ছিল \"\\\"নিবন্ধিত\\\"\"");
});
test("[l14/10-fix-indexof] ফল: isRegistered([\"নীলা\", \"সুমি\"], \"সুমি\")", () => {
  assert.strictEqual(evalIn(F("firstok.js"), "JSON.stringify(isRegistered([\"নীলা\", \"সুমি\"], \"সুমি\"))").value, "\"নিবন্ধিত\"", "`JSON.stringify(isRegistered([\"নীলা\", \"সুমি\"], \"সুমি\"))` → আশা ছিল \"\\\"নিবন্ধিত\\\"\"");
});
test("[l14/10-fix-indexof] ফল: isRegistered([\"নীলা\"], \"রাকিব\")", () => {
  assert.strictEqual(evalIn(F("firstok.js"), "JSON.stringify(isRegistered([\"নীলা\"], \"রাকিব\"))").value, "\"নতুন\"", "`JSON.stringify(isRegistered([\"নীলা\"], \"রাকিব\"))` → আশা ছিল \"\\\"নতুন\\\"\"");
});
