const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/debug-1] ফল: removeTask(a, \"ক\"), যেখানে a = [\"ক\", \"খ\", \"গ\"]", () => {
  assert.strictEqual(evalIn(F("tasklist.js"), "(() => { const a = [\"ক\", \"খ\", \"গ\"]; const r = removeTask(a, \"ক\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[null,[\"খ\",\"গ\"]]", "`(() => { const a = [\"ক\", \"খ\", \"গ\"]; const r = removeTask(a, \"ক\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[null,[\\\"খ\\\",\\\"গ\\\"]]\"");
});
test("[l14/debug-1] ফল: removeTask(a, \"খ\"), যেখানে a = [\"ক\", \"খ\", \"গ\", \"ঘ\"]", () => {
  assert.strictEqual(evalIn(F("tasklist.js"), "(() => { const a = [\"ক\", \"খ\", \"গ\", \"ঘ\"]; const r = removeTask(a, \"খ\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[null,[\"ক\",\"গ\",\"ঘ\"]]", "`(() => { const a = [\"ক\", \"খ\", \"গ\", \"ঘ\"]; const r = removeTask(a, \"খ\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[null,[\\\"ক\\\",\\\"গ\\\",\\\"ঘ\\\"]]\"");
});
test("[l14/debug-1] ফল: removeTask(a, \"ঝ\"), যেখানে a = [\"ক\"]", () => {
  assert.strictEqual(evalIn(F("tasklist.js"), "(() => { const a = [\"ক\"]; const r = removeTask(a, \"ঝ\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"এই নামে কোনো কাজ নেই\",[\"ক\"]]", "`(() => { const a = [\"ক\"]; const r = removeTask(a, \"ঝ\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"এই নামে কোনো কাজ নেই\\\",[\\\"ক\\\"]]\"");
});
