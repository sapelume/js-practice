const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/04-student] ফল: new Student(\"নীলা\", [80, 72, 91])", () => {
  assert.strictEqual(evalIn(F("student.js"), "JSON.stringify(new Student(\"নীলা\", [80, 72, 91]))").value, "{\"name\":\"নীলা\",\"marks\":[80,72,91],\"total\":243,\"passed\":true}", "`JSON.stringify(new Student(\"নীলা\", [80, 72, 91]))` → আশা ছিল \"{\\\"name\\\":\\\"নীলা\\\",\\\"marks\\\":[80,72,91],\\\"total\\\":243,\\\"passed\\\":true}\"");
});
test("[l17/04-student] ফল: new Student(\"রবি\", [45, 30, 60])", () => {
  assert.strictEqual(evalIn(F("student.js"), "JSON.stringify(new Student(\"রবি\", [45, 30, 60]))").value, "{\"name\":\"রবি\",\"marks\":[45,30,60],\"total\":135,\"passed\":false}", "`JSON.stringify(new Student(\"রবি\", [45, 30, 60]))` → আশা ছিল \"{\\\"name\\\":\\\"রবি\\\",\\\"marks\\\":[45,30,60],\\\"total\\\":135,\\\"passed\\\":false}\"");
});
test("[l17/04-student] ফল: new Student(\"সুমি\", [])", () => {
  assert.strictEqual(evalIn(F("student.js"), "JSON.stringify(new Student(\"সুমি\", []))").value, "{\"name\":\"সুমি\",\"marks\":[],\"total\":0,\"passed\":false}", "`JSON.stringify(new Student(\"সুমি\", []))` → আশা ছিল \"{\\\"name\\\":\\\"সুমি\\\",\\\"marks\\\":[],\\\"total\\\":0,\\\"passed\\\":false}\"");
});
test("[l17/04-student] ফল: new Student(\"অমি\", [33]).passed", () => {
  assert.strictEqual(evalIn(F("student.js"), "new Student(\"অমি\", [33]).passed").value, true, "`new Student(\"অমি\", [33]).passed` → আশা ছিল true");
});
