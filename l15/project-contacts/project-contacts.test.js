const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/project-contacts] ফল: addContact(a, {\"name\": \" নীলা \", \"phone\": \"01711111111\", \"area\": \"রামপ", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "(() => { const a = []; const r = addContact(a, {\"name\": \" নীলা \", \"phone\": \"01711111111\", \"area\": \"রামপুরা\"}); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[null,[{\"name\":\"নীলা\",\"phone\":\"01711111111\",\"area\":\"রামপুরা\"}]]", "`(() => { const a = []; const r = addContact(a, {\"name\": \" নীলা \", \"phone\": \"01711111111\", \"area\": \"রামপুরা\"}); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[null,[{\\\"name\\\":\\\"নীলা\\\",\\\"phone\\\":\\\"01711111111\\\",\\\"area\\\":\\\"রামপুরা\\\"}]]\"");
});
test("[l15/project-contacts] ফল: addContact([], {\"name\": \"ক\", \"phone\": \"01711111111\", \"area\": \"রামপুরা\"", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "JSON.stringify(addContact([], {\"name\": \"ক\", \"phone\": \"01711111111\", \"area\": \"রামপুরা\"}))").value, "\"নাম অন্তত 2 অক্ষরের\"", "`JSON.stringify(addContact([], {\"name\": \"ক\", \"phone\": \"01711111111\", \"area\": \"রামপুরা\"}))` → আশা ছিল \"\\\"নাম অন্তত 2 অক্ষরের\\\"\"");
});
test("[l15/project-contacts] ফল: addContact([], {\"name\": \"নীলা\", \"phone\": \"1711111111\", \"area\": \"রামপুর", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "JSON.stringify(addContact([], {\"name\": \"নীলা\", \"phone\": \"1711111111\", \"area\": \"রামপুরা\"}))").value, "\"ফোন নম্বর ঠিক নয়\"", "`JSON.stringify(addContact([], {\"name\": \"নীলা\", \"phone\": \"1711111111\", \"area\": \"রামপুরা\"}))` → আশা ছিল \"\\\"ফোন নম্বর ঠিক নয়\\\"\"");
});
test("[l15/project-contacts] ফল: addContact([{\"name\": \"নীলা\", \"phone\": \"01711111111\", \"area\": \"রামপুরা\"", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "JSON.stringify(addContact([{\"name\": \"নীলা\", \"phone\": \"01711111111\", \"area\": \"রামপুরা\"}], {\"name\": \"সুমি\", \"phone\": \"01711111111\", \"area\": \"বনশ্রী\"}))").value, "\"এই নম্বর আগেই আছে\"", "`JSON.stringify(addContact([{\"name\": \"নীলা\", \"phone\": \"01711111111\", \"area\": \"রামপুরা\"}], {\"name\": \"সুমি\", \"phone\": \"01711111111\", \"area\": \"বনশ্রী\"}))` → আশা ছিল \"\\\"এই নম্বর আগেই আছে\\\"\"");
});
test("[l15/project-contacts] ফল: findByArea([{\"name\": \"নীলা\", \"phone\": \"01711111111\", \"area\": \"রামপুরা\"", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "JSON.stringify(findByArea([{\"name\": \"নীলা\", \"phone\": \"01711111111\", \"area\": \"রামপুরা\"}, {\"name\": \"সুমি\", \"phone\": \"01822222222\", \"area\": \"বনশ্রী\"}], \"রামপুরা\"))").value, "[\"নীলা\"]", "`JSON.stringify(findByArea([{\"name\": \"নীলা\", \"phone\": \"01711111111\", \"area\": \"রামপুরা\"}, {\"name\": \"সুমি\", \"phone\": \"01822222222\", \"area\": \"বনশ্রী\"}], \"রামপুরা\"))` → আশা ছিল \"[\\\"নীলা\\\"]\"");
});
test("[l15/project-contacts] ফল: updatePhone(a, \"নীলা\", \"01933333333\"), যেখানে a = [{\"name\": \"নীলা\", \"p", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "(() => { const a = [{\"name\": \"নীলা\", \"phone\": \"01711111111\"}]; const r = updatePhone(a, \"নীলা\", \"01933333333\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[null,[{\"name\":\"নীলা\",\"phone\":\"01933333333\"}]]", "`(() => { const a = [{\"name\": \"নীলা\", \"phone\": \"01711111111\"}]; const r = updatePhone(a, \"নীলা\", \"01933333333\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[null,[{\\\"name\\\":\\\"নীলা\\\",\\\"phone\\\":\\\"01933333333\\\"}]]\"");
});
test("[l15/project-contacts] ফল: updatePhone([], \"নীলা\", \"01933333333\")", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "JSON.stringify(updatePhone([], \"নীলা\", \"01933333333\"))").value, "\"এই নামে কেউ নেই\"", "`JSON.stringify(updatePhone([], \"নীলা\", \"01933333333\"))` → আশা ছিল \"\\\"এই নামে কেউ নেই\\\"\"");
});
test("[l15/project-contacts] ফল: exportBook([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}])", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "JSON.stringify(exportBook([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}]))").value, "\"[\\n  {\\n    \\\"name\\\": \\\"নীলা\\\",\\n    \\\"phone\\\": \\\"01711111111\\\"\\n  }\\n]\"", "`JSON.stringify(exportBook([{\"name\": \"নীলা\", \"phone\": \"01711111111\"}]))` → আশা ছিল \"\\\"[\\\\n  {\\\\n    \\\\\\\"name\\\\\\\": \\\\\\\"নীলা\\\\\\\",\\\\n    \\\\\\\"phone\\\\\\\": \\\\\\\"01711111111\\\\\\\"\\\\n  }\\\\n]\\\"\"");
});
test("[l15/project-contacts] ফল: importBook('[{\"name\":\"নীলা\"}]')", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "JSON.stringify(importBook('[{\"name\":\"নীলা\"}]'))").value, "[{\"name\":\"নীলা\"}]", "`JSON.stringify(importBook('[{\"name\":\"নীলা\"}]'))` → আশা ছিল \"[{\\\"name\\\":\\\"নীলা\\\"}]\"");
});
test("[l15/project-contacts] ঠিক উত্তর: ", () => {
  expectLines(F("contacts.js"), ["নীলা", "2"], {});
});
