const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/26-safe-urgent] ফল: withUrgent(a, \"জরুরি\"), যেখানে a = [\"বাজার\", \"রান্না\"]", () => {
  assert.strictEqual(evalIn(F("urgent.js"), "(() => { const a = [\"বাজার\", \"রান্না\"]; const r = withUrgent(a, \"জরুরি\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[\"জরুরি\",\"বাজার\",\"রান্না\"],[\"বাজার\",\"রান্না\"]]", "`(() => { const a = [\"বাজার\", \"রান্না\"]; const r = withUrgent(a, \"জরুরি\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[\\\"জরুরি\\\",\\\"বাজার\\\",\\\"রান্না\\\"],[\\\"বাজার\\\",\\\"রান্না\\\"]]\"");
});
test("[l14/26-safe-urgent] ফল: withUrgent(a, \"একমাত্র\"), যেখানে a = []", () => {
  assert.strictEqual(evalIn(F("urgent.js"), "(() => { const a = []; const r = withUrgent(a, \"একমাত্র\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[\"একমাত্র\"],[]]", "`(() => { const a = []; const r = withUrgent(a, \"একমাত্র\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[\\\"একমাত্র\\\"],[]]\"");
});
test("[l14/26-safe-urgent] ফল: (() => { const a = ['ক']; return withUrgent(a, 'খ') === a; })()", () => {
  assert.strictEqual(evalIn(F("urgent.js"), "(() => { const a = ['ক']; return withUrgent(a, 'খ') === a; })()").value, false, "`(() => { const a = ['ক']; return withUrgent(a, 'খ') === a; })()` → আশা ছিল false");
});
