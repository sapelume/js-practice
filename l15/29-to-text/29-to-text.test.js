const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/29-to-text] ফল: toText([{\"id\": 1, \"title\": \"বাজার\"}])", () => {
  assert.strictEqual(evalIn(F("totext.js"), "JSON.stringify(toText([{\"id\": 1, \"title\": \"বাজার\"}]))").value, "\"[\\n  {\\n    \\\"id\\\": 1,\\n    \\\"title\\\": \\\"বাজার\\\"\\n  }\\n]\"", "`JSON.stringify(toText([{\"id\": 1, \"title\": \"বাজার\"}]))` → আশা ছিল \"\\\"[\\\\n  {\\\\n    \\\\\\\"id\\\\\\\": 1,\\\\n    \\\\\\\"title\\\\\\\": \\\\\\\"বাজার\\\\\\\"\\\\n  }\\\\n]\\\"\"");
});
test("[l15/29-to-text] ফল: typeof toText([])", () => {
  assert.strictEqual(evalIn(F("totext.js"), "typeof toText([])").value, "string", "`typeof toText([])` → আশা ছিল \"string\"");
});
test("[l15/29-to-text] ফল: আগে toText, তারপর fromText", () => {
  assert.strictEqual(evalIn(F("totext.js"), "JSON.stringify(fromText(toText([{ id: 1, title: \"বাজার\", done: false }])))").value, "[{\"id\":1,\"title\":\"বাজার\",\"done\":false}]", "`JSON.stringify(fromText(toText([{ id: 1, title: \"বাজার\", done: false }])))` → আশা ছিল \"[{\\\"id\\\":1,\\\"title\\\":\\\"বাজার\\\",\\\"done\\\":false}]\"");
});
