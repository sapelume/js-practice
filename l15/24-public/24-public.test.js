const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/24-public] ফল: publicUser({\"name\": \"রিনা\", \"phone\": \"01711111111\", \"password\": \"x9!a\"", () => {
  assert.strictEqual(evalIn(F("public.js"), "JSON.stringify(publicUser({\"name\": \"রিনা\", \"phone\": \"01711111111\", \"password\": \"x9!a\", \"pin\": \"1234\"}))").value, "{\"name\":\"রিনা\",\"phone\":\"01711111111\"}", "`JSON.stringify(publicUser({\"name\": \"রিনা\", \"phone\": \"01711111111\", \"password\": \"x9!a\", \"pin\": \"1234\"}))` → আশা ছিল \"{\\\"name\\\":\\\"রিনা\\\",\\\"phone\\\":\\\"01711111111\\\"}\"");
});
test("[l15/24-public] ফল: publicUser({\"name\": \"নীলা\"})", () => {
  assert.strictEqual(evalIn(F("public.js"), "JSON.stringify(publicUser({\"name\": \"নীলা\"}))").value, "{\"name\":\"নীলা\"}", "`JSON.stringify(publicUser({\"name\": \"নীলা\"}))` → আশা ছিল \"{\\\"name\\\":\\\"নীলা\\\"}\"");
});
test("[l15/24-public] ফল: publicUser(a), যেখানে a = {\"name\": \"রিনা\", \"password\": \"x\"}", () => {
  assert.strictEqual(evalIn(F("public.js"), "(() => { const a = {\"name\": \"রিনা\", \"password\": \"x\"}; const r = publicUser(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"name\":\"রিনা\"},{\"name\":\"রিনা\",\"password\":\"x\"}]", "`(() => { const a = {\"name\": \"রিনা\", \"password\": \"x\"}; const r = publicUser(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"name\\\":\\\"রিনা\\\"},{\\\"name\\\":\\\"রিনা\\\",\\\"password\\\":\\\"x\\\"}]\"");
});
