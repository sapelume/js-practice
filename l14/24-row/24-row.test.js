const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/24-row] ফল: readOrder(\"নীলা, 3, মিরপুর\")", () => {
  assert.strictEqual(evalIn(F("row.js"), "JSON.stringify(readOrder(\"নীলা, 3, মিরপুর\"))").value, "\"নীলা: 3 বক্স, মিরপুর\"", "`JSON.stringify(readOrder(\"নীলা, 3, মিরপুর\"))` → আশা ছিল \"\\\"নীলা: 3 বক্স, মিরপুর\\\"\"");
});
test("[l14/24-row] ফল: readOrder(\" সুমি ,1,ধানমন্ডি \")", () => {
  assert.strictEqual(evalIn(F("row.js"), "JSON.stringify(readOrder(\" সুমি ,1,ধানমন্ডি \"))").value, "\"সুমি: 1 বক্স, ধানমন্ডি\"", "`JSON.stringify(readOrder(\" সুমি ,1,ধানমন্ডি \"))` → আশা ছিল \"\\\"সুমি: 1 বক্স, ধানমন্ডি\\\"\"");
});
test("[l14/24-row] ফল: readOrder(\"নীলা, তিন, মিরপুর\")", () => {
  assert.strictEqual(evalIn(F("row.js"), "JSON.stringify(readOrder(\"নীলা, তিন, মিরপুর\"))").value, "\"ভুল লাইন\"", "`JSON.stringify(readOrder(\"নীলা, তিন, মিরপুর\"))` → আশা ছিল \"\\\"ভুল লাইন\\\"\"");
});
test("[l14/24-row] ফল: readOrder(\"নীলা, 3\")", () => {
  assert.strictEqual(evalIn(F("row.js"), "JSON.stringify(readOrder(\"নীলা, 3\"))").value, "\"ভুল লাইন\"", "`JSON.stringify(readOrder(\"নীলা, 3\"))` → আশা ছিল \"\\\"ভুল লাইন\\\"\"");
});
test("[l14/24-row] ফল: readOrder(\"নীলা, 0, মিরপুর\")", () => {
  assert.strictEqual(evalIn(F("row.js"), "JSON.stringify(readOrder(\"নীলা, 0, মিরপুর\"))").value, "\"ভুল লাইন\"", "`JSON.stringify(readOrder(\"নীলা, 0, মিরপুর\"))` → আশা ছিল \"\\\"ভুল লাইন\\\"\"");
});
test("[l14/24-row] ফল: readOrder(\", 2, উত্তরা\")", () => {
  assert.strictEqual(evalIn(F("row.js"), "JSON.stringify(readOrder(\", 2, উত্তরা\"))").value, "\"ভুল লাইন\"", "`JSON.stringify(readOrder(\", 2, উত্তরা\"))` → আশা ছিল \"\\\"ভুল লাইন\\\"\"");
});
