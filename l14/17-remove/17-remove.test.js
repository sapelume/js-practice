const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/17-remove] ফল: removeTask(a, \" রান্না\"), যেখানে a = [\"বাজার\", \"রান্না\", \"ডেলিভারি\"]", () => {
  assert.strictEqual(evalIn(F("remove.js"), "(() => { const a = [\"বাজার\", \"রান্না\", \"ডেলিভারি\"]; const r = removeTask(a, \" রান্না\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[null,[\"বাজার\",\"ডেলিভারি\"]]", "`(() => { const a = [\"বাজার\", \"রান্না\", \"ডেলিভারি\"]; const r = removeTask(a, \" রান্না\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[null,[\\\"বাজার\\\",\\\"ডেলিভারি\\\"]]\"");
});
test("[l14/17-remove] ফল: removeTask(a, \"ঘুম\"), যেখানে a = [\"বাজার\"]", () => {
  assert.strictEqual(evalIn(F("remove.js"), "(() => { const a = [\"বাজার\"]; const r = removeTask(a, \"ঘুম\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"এই নামে কোনো কাজ নেই\",[\"বাজার\"]]", "`(() => { const a = [\"বাজার\"]; const r = removeTask(a, \"ঘুম\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"এই নামে কোনো কাজ নেই\\\",[\\\"বাজার\\\"]]\"");
});
test("[l14/17-remove] ফল: removeTask(a, \"খ\"), যেখানে a = [\"ক\", \"খ\", \"গ\", \"ঘ\"]", () => {
  assert.strictEqual(evalIn(F("remove.js"), "(() => { const a = [\"ক\", \"খ\", \"গ\", \"ঘ\"]; const r = removeTask(a, \"খ\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[null,[\"ক\",\"গ\",\"ঘ\"]]", "`(() => { const a = [\"ক\", \"খ\", \"গ\", \"ঘ\"]; const r = removeTask(a, \"খ\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[null,[\\\"ক\\\",\\\"গ\\\",\\\"ঘ\\\"]]\"");
});
