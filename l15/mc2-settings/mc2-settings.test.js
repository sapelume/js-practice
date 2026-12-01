const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/mc2-settings] ফল: mergeSettings({\"theme\": \"light\", \"lang\": \"bn\", \"size\": 16}, {\"theme\": ", () => {
  assert.strictEqual(evalIn(F("settings.js"), "JSON.stringify(mergeSettings({\"theme\": \"light\", \"lang\": \"bn\", \"size\": 16}, {\"theme\": \"dark\"}))").value, "{\"theme\":\"dark\",\"lang\":\"bn\",\"size\":16}", "`JSON.stringify(mergeSettings({\"theme\": \"light\", \"lang\": \"bn\", \"size\": 16}, {\"theme\": \"dark\"}))` → আশা ছিল \"{\\\"theme\\\":\\\"dark\\\",\\\"lang\\\":\\\"bn\\\",\\\"size\\\":16}\"");
});
test("[l15/mc2-settings] ফল: mergeSettings({theme: \"light\", lang: \"bn\"}, {theme: undefined, lang: \"", () => {
  assert.strictEqual(evalIn(F("settings.js"), "JSON.stringify(mergeSettings({ theme: \"light\", lang: \"bn\" }, { theme: undefined, lang: \"en\" }))").value, "{\"theme\":\"light\",\"lang\":\"en\"}", "`JSON.stringify(mergeSettings({ theme: \"light\", lang: \"bn\" }, { theme: undefined, lang: \"en\" }))` → আশা ছিল \"{\\\"theme\\\":\\\"light\\\",\\\"lang\\\":\\\"en\\\"}\"");
});
test("[l15/mc2-settings] ফল: mergeSettings(a, {\"theme\": \"dark\"}), যেখানে a = {\"theme\": \"light\"}", () => {
  assert.strictEqual(evalIn(F("settings.js"), "(() => { const a = {\"theme\": \"light\"}; const r = mergeSettings(a, {\"theme\": \"dark\"}); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[{\"theme\":\"dark\"},{\"theme\":\"light\"}]", "`(() => { const a = {\"theme\": \"light\"}; const r = mergeSettings(a, {\"theme\": \"dark\"}); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[{\\\"theme\\\":\\\"dark\\\"},{\\\"theme\\\":\\\"light\\\"}]\"");
});
