const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/09-parse-or] ফল: parseOr('{\"theme\":\"dark\",\"size\":14}', {})", () => {
  assert.strictEqual(evalIn(F("settings.js"), "JSON.stringify(parseOr('{\"theme\":\"dark\",\"size\":14}', {}))").value, "{\"theme\":\"dark\",\"size\":14}", "`JSON.stringify(parseOr('{\"theme\":\"dark\",\"size\":14}', {}))` → আশা ছিল \"{\\\"theme\\\":\\\"dark\\\",\\\"size\\\":14}\"");
});
test("[l18/09-parse-or] ফল: parseOr(\"{theme: dark}\", { theme: \"light\" })", () => {
  assert.strictEqual(evalIn(F("settings.js"), "JSON.stringify(parseOr(\"{theme: dark}\", { theme: \"light\" }))").value, "{\"theme\":\"light\"}", "`JSON.stringify(parseOr(\"{theme: dark}\", { theme: \"light\" }))` → আশা ছিল \"{\\\"theme\\\":\\\"light\\\"}\"");
});
test("[l18/09-parse-or] ফল: parseOr(\"\", null)", () => {
  assert.strictEqual(evalIn(F("settings.js"), "JSON.stringify(parseOr(\"\", null))").value, "null", "`JSON.stringify(parseOr(\"\", null))` → আশা ছিল \"null\"");
});
test("[l18/09-parse-or] ফল: parseOr(\"[1, 2, 3]\", [])", () => {
  assert.strictEqual(evalIn(F("settings.js"), "JSON.stringify(parseOr(\"[1, 2, 3]\", []))").value, "[1,2,3]", "`JSON.stringify(parseOr(\"[1, 2, 3]\", []))` → আশা ছিল \"[1,2,3]\"");
});
test("[l18/09-parse-or] ফল: parseOr(\"[1, 2,]\", [])", () => {
  assert.strictEqual(evalIn(F("settings.js"), "JSON.stringify(parseOr(\"[1, 2,]\", []))").value, "[]", "`JSON.stringify(parseOr(\"[1, 2,]\", []))` → আশা ছিল \"[]\"");
});
test("[l18/09-parse-or] code-এর নিয়ম: শুধু SyntaxError হলে fallback।", () => {
  assert.match(source(F("settings.js")), /SyntaxError/, "শুধু SyntaxError হলে fallback।");
});
