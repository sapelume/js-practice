const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/debug-3] ফল: planDay(a, \"জরুরি\"), যেখানে a = [\"বাজার\", \"রান্না\"]", () => {
  assert.strictEqual(evalIn(F("plan.js"), "(() => { const a = [\"বাজার\", \"রান্না\"]; const r = planDay(a, \"জরুরি\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[\"জরুরি\",\"বাজার\",\"রান্না\",\"হিসাব\"],[\"বাজার\",\"রান্না\"]]", "`(() => { const a = [\"বাজার\", \"রান্না\"]; const r = planDay(a, \"জরুরি\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[\\\"জরুরি\\\",\\\"বাজার\\\",\\\"রান্না\\\",\\\"হিসাব\\\"],[\\\"বাজার\\\",\\\"রান্না\\\"]]\"");
});
test("[l14/debug-3] ফল: firstThree(a), যেখানে a = [\"ক\", \"খ\", \"গ\", \"ঘ\"]", () => {
  assert.strictEqual(evalIn(F("plan.js"), "(() => { const a = [\"ক\", \"খ\", \"গ\", \"ঘ\"]; const r = firstThree(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[\"ক\",\"খ\",\"গ\"],[\"ক\",\"খ\",\"গ\",\"ঘ\"]]", "`(() => { const a = [\"ক\", \"খ\", \"গ\", \"ঘ\"]; const r = firstThree(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[\\\"ক\\\",\\\"খ\\\",\\\"গ\\\"],[\\\"ক\\\",\\\"খ\\\",\\\"গ\\\",\\\"ঘ\\\"]]\"");
});
