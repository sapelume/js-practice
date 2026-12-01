const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/project-results] ফল: total({\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": 7", () => {
  assert.strictEqual(evalIn(F("results.js"), "JSON.stringify(total({\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": 78, \"math\": 92}}))").value, "255", "`JSON.stringify(total({\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": 78, \"math\": 92}}))` → আশা ছিল \"255\"");
});
test("[l16/project-results] ফল: grade(85)", () => {
  assert.strictEqual(evalIn(F("results.js"), "JSON.stringify(grade(85))").value, "\"A+\"", "`JSON.stringify(grade(85))` → আশা ছিল \"\\\"A+\\\"\"");
});
test("[l16/project-results] ফল: grade(72.5)", () => {
  assert.strictEqual(evalIn(F("results.js"), "JSON.stringify(grade(72.5))").value, "\"A\"", "`JSON.stringify(grade(72.5))` → আশা ছিল \"\\\"A\\\"\"");
});
test("[l16/project-results] ফল: grade(33)", () => {
  assert.strictEqual(evalIn(F("results.js"), "JSON.stringify(grade(33))").value, "\"D\"", "`JSON.stringify(grade(33))` → আশা ছিল \"\\\"D\\\"\"");
});
test("[l16/project-results] ফল: grade(20)", () => {
  assert.strictEqual(evalIn(F("results.js"), "JSON.stringify(grade(20))").value, "\"F\"", "`JSON.stringify(grade(20))` → আশা ছিল \"\\\"F\\\"\"");
});
test("[l16/project-results] ফল: passed({\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": ", () => {
  assert.strictEqual(evalIn(F("results.js"), "JSON.stringify(passed({\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": 78, \"math\": 92}}))").value, "true", "`JSON.stringify(passed({\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": 78, \"math\": 92}}))` → আশা ছিল \"true\"");
});
test("[l16/project-results] ফল: passed({\"name\": \"সুমি\", \"roll\": 1, \"marks\": {\"bangla\": 70, \"english\": ", () => {
  assert.strictEqual(evalIn(F("results.js"), "JSON.stringify(passed({\"name\": \"সুমি\", \"roll\": 1, \"marks\": {\"bangla\": 70, \"english\": 65, \"math\": 30}}))").value, "false", "`JSON.stringify(passed({\"name\": \"সুমি\", \"roll\": 1, \"marks\": {\"bangla\": 70, \"english\": 65, \"math\": 30}}))` → আশা ছিল \"false\"");
});
test("[l16/project-results] ফল: resultSheet([{\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"engl", () => {
  assert.strictEqual(evalIn(F("results.js"), "JSON.stringify(resultSheet([{\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": 78, \"math\": 92}}, {\"name\": \"সুমি\", \"roll\": 1, \"marks\": {\"bangla\": 70, \"english\": 65, \"math\": 30}}, {\"name\": \"রাকিব\", \"roll\": 2, \"marks\": {\"bangla\": 88, \"english\": 80, \"math\": 87}}]))").value, "[\"1. রাকিব (roll 2) — 255 — A+\",\"2. নীলা (roll 3) — 255 — A+\",\"3. সুমি (roll 1) — 165 — F (ফেল)\"]", "`JSON.stringify(resultSheet([{\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": 78, \"math\": 92}}, {\"name\": \"সুমি\", \"roll\": 1, \"marks\": {\"bangla\": 70, \"english\": 65, \"math\": 30}}, {\"name\": \"রাকিব\", \"roll\": 2, \"marks\": {\"bangla\": 88, \"english\": 80, \"math\": 87}}]))` → আশা ছিল \"[\\\"1. রাকিব (roll 2) — 255 — A+\\\",\\\"2. নীলা (roll 3) — 255 — A+\\\",\\\"3. সুমি (roll 1) — 165 — F (ফেল)\\\"]\"");
});
test("[l16/project-results] ফল: resultSheet([])", () => {
  assert.strictEqual(evalIn(F("results.js"), "JSON.stringify(resultSheet([]))").value, "[]", "`JSON.stringify(resultSheet([]))` → আশা ছিল \"[]\"");
});
test("[l16/project-results] ফল: subjectTop([{\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"engli", () => {
  assert.strictEqual(evalIn(F("results.js"), "JSON.stringify(subjectTop([{\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": 78, \"math\": 92}}, {\"name\": \"সুমি\", \"roll\": 1, \"marks\": {\"bangla\": 70, \"english\": 65, \"math\": 30}}, {\"name\": \"রাকিব\", \"roll\": 2, \"marks\": {\"bangla\": 88, \"english\": 80, \"math\": 87}}], \"bangla\"))").value, "\"রাকিব\"", "`JSON.stringify(subjectTop([{\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": 78, \"math\": 92}}, {\"name\": \"সুমি\", \"roll\": 1, \"marks\": {\"bangla\": 70, \"english\": 65, \"math\": 30}}, {\"name\": \"রাকিব\", \"roll\": 2, \"marks\": {\"bangla\": 88, \"english\": 80, \"math\": 87}}], \"bangla\"))` → আশা ছিল \"\\\"রাকিব\\\"\"");
});
test("[l16/project-results] ফল: subjectTop([], \"math\")", () => {
  assert.strictEqual(evalIn(F("results.js"), "JSON.stringify(subjectTop([], \"math\"))").value, "null", "`JSON.stringify(subjectTop([], \"math\"))` → আশা ছিল \"null\"");
});
test("[l16/project-results] ফল: resultSheet(a), যেখানে a = [{\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"ban", () => {
  assert.strictEqual(evalIn(F("results.js"), "(() => { const a = [{\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": 78, \"math\": 92}}, {\"name\": \"সুমি\", \"roll\": 1, \"marks\": {\"bangla\": 70, \"english\": 65, \"math\": 30}}]; const r = resultSheet(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[\"1. নীলা (roll 3) — 255 — A+\",\"2. সুমি (roll 1) — 165 — F (ফেল)\"],[{\"name\":\"নীলা\",\"roll\":3,\"marks\":{\"bangla\":85,\"english\":78,\"math\":92}},{\"name\":\"সুমি\",\"roll\":1,\"marks\":{\"bangla\":70,\"english\":65,\"math\":30}}]]", "`(() => { const a = [{\"name\": \"নীলা\", \"roll\": 3, \"marks\": {\"bangla\": 85, \"english\": 78, \"math\": 92}}, {\"name\": \"সুমি\", \"roll\": 1, \"marks\": {\"bangla\": 70, \"english\": 65, \"math\": 30}}]; const r = resultSheet(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[\\\"1. নীলা (roll 3) — 255 — A+\\\",\\\"2. সুমি (roll 1) — 165 — F (ফেল)\\\"],[{\\\"name\\\":\\\"নীলা\\\",\\\"roll\\\":3,\\\"marks\\\":{\\\"bangla\\\":85,\\\"english\\\":78,\\\"math\\\":92}},{\\\"name\\\":\\\"সুমি\\\",\\\"roll\\\":1,\\\"marks\\\":{\\\"bangla\\\":70,\\\"english\\\":65,\\\"math\\\":30}}]]\"");
});
test("[l16/project-results] ঠিক উত্তর: ", () => {
  expectLines(F("results.js"), ["1. রাকিব (roll 2) — 255 — A+", "2. নীলা (roll 3) — 255 — A+", "3. সুমি (roll 1) — 165 — F (ফেল)", "অঙ্কে সেরা: নীলা"], {});
});
