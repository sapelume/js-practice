const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/20-rename] ফল: নমুনায় high", () => {
  assert.strictEqual(evalIn(F("names.js"), "JSON.stringify(openTitlesByPriority([{ title: \"বাজার\", priority: \"high\", done: false }, { title: \"বিল\", priority: \"high\", done: true }, { title: \"রান্না\", priority: \"low\", done: false }, { title: \"ওষুধ\", priority: \"high\", done: false }], \"high\"))").value, "{\"count\":2,\"titles\":[\"বাজার\",\"ওষুধ\"]}", "`JSON.stringify(openTitlesByPriority([{ title: \"বাজার\", priority: \"high\", done: false }, { title: \"বিল\", priority: \"high\", done: true }, { title: \"রান্না\", priority: \"low\", done: false }, { title: \"ওষুধ\", priority: \"high\", done: false }], \"high\"))` → আশা ছিল \"{\\\"count\\\":2,\\\"titles\\\":[\\\"বাজার\\\",\\\"ওষুধ\\\"]}\"");
});
test("[l21/20-rename] ফল: openTitlesByPriority([], \"low\")", () => {
  assert.strictEqual(evalIn(F("names.js"), "JSON.stringify(openTitlesByPriority([], \"low\"))").value, "{\"count\":0,\"titles\":[]}", "`JSON.stringify(openTitlesByPriority([], \"low\"))` → আশা ছিল \"{\\\"count\\\":0,\\\"titles\\\":[]}\"");
});
test("[l21/20-rename] code-এর নিয়ম: এক অক্ষরের নাম নয়।", () => {
  assert.doesNotMatch(source(F("names.js")), /\b(const|let|function)\s+[a-z]\b|\(\s*[a-z]\s*(,|\))|\(\s*[a-z]\s*\)\s*=>/, "এক অক্ষরের নাম নয়।");
});
