const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/mc1-phone] ফল: findPhone([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}, {\"name\": \"সুমি\", ", () => {
  assert.strictEqual(evalIn(F("phone.js"), "JSON.stringify(findPhone([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}, {\"name\": \"সুমি\", \"phone\": \"01822222222\"}], \"সুমি\"))").value, "\"সুমি: 01822222222\"", "`JSON.stringify(findPhone([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}, {\"name\": \"সুমি\", \"phone\": \"01822222222\"}], \"সুমি\"))` → আশা ছিল \"\\\"সুমি: 01822222222\\\"\"");
});
test("[l15/mc1-phone] ফল: findPhone([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}, {\"name\": \"সুমি\", ", () => {
  assert.strictEqual(evalIn(F("phone.js"), "JSON.stringify(findPhone([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}, {\"name\": \"সুমি\", \"phone\": \"01822222222\"}], \" নীলা \"))").value, "\"নীলা: 01711111111\"", "`JSON.stringify(findPhone([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}, {\"name\": \"সুমি\", \"phone\": \"01822222222\"}], \" নীলা \"))` → আশা ছিল \"\\\"নীলা: 01711111111\\\"\"");
});
test("[l15/mc1-phone] ফল: findPhone([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}, {\"name\": \"সুমি\", ", () => {
  assert.strictEqual(evalIn(F("phone.js"), "JSON.stringify(findPhone([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}, {\"name\": \"সুমি\", \"phone\": \"01822222222\"}], \"রাকিব\"))").value, "\"রাকিব নামে কেউ নেই\"", "`JSON.stringify(findPhone([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}, {\"name\": \"সুমি\", \"phone\": \"01822222222\"}], \"রাকিব\"))` → আশা ছিল \"\\\"রাকিব নামে কেউ নেই\\\"\"");
});
