const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/09-find] ফল: hasCustomer([\"নীলা\", \"সুমি\"], \" সুমি \")", () => {
  assert.strictEqual(evalIn(F("find.js"), "JSON.stringify(hasCustomer([\"নীলা\", \"সুমি\"], \" সুমি \"))").value, "true", "`JSON.stringify(hasCustomer([\"নীলা\", \"সুমি\"], \" সুমি \"))` → আশা ছিল \"true\"");
});
test("[l14/09-find] ফল: hasCustomer([\"নীলা\"], \"সু\")", () => {
  assert.strictEqual(evalIn(F("find.js"), "JSON.stringify(hasCustomer([\"নীলা\"], \"সু\"))").value, "false", "`JSON.stringify(hasCustomer([\"নীলা\"], \"সু\"))` → আশা ছিল \"false\"");
});
test("[l14/09-find] ফল: positionOf([\"নীলা\", \"সুমি\", \"রাকিব\"], \"নীলা\")", () => {
  assert.strictEqual(evalIn(F("find.js"), "JSON.stringify(positionOf([\"নীলা\", \"সুমি\", \"রাকিব\"], \"নীলা\"))").value, "1", "`JSON.stringify(positionOf([\"নীলা\", \"সুমি\", \"রাকিব\"], \"নীলা\"))` → আশা ছিল \"1\"");
});
test("[l14/09-find] ফল: positionOf([\"নীলা\", \"সুমি\", \"রাকিব\"], \"রাকিব\")", () => {
  assert.strictEqual(evalIn(F("find.js"), "JSON.stringify(positionOf([\"নীলা\", \"সুমি\", \"রাকিব\"], \"রাকিব\"))").value, "3", "`JSON.stringify(positionOf([\"নীলা\", \"সুমি\", \"রাকিব\"], \"রাকিব\"))` → আশা ছিল \"3\"");
});
test("[l14/09-find] ফল: positionOf([\"নীলা\"], \"তানিয়া\")", () => {
  assert.strictEqual(evalIn(F("find.js"), "JSON.stringify(positionOf([\"নীলা\"], \"তানিয়া\"))").value, "\"নেই\"", "`JSON.stringify(positionOf([\"নীলা\"], \"তানিয়া\"))` → আশা ছিল \"\\\"নেই\\\"\"");
});
