const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/mc2-tdd-chunk] ফল: chunk([1, 2, 3, 4], 2)", () => {
  assert.strictEqual(evalIn(F("chunk.js"), "JSON.stringify(chunk([1, 2, 3, 4], 2))").value, "[[1,2],[3,4]]", "`JSON.stringify(chunk([1, 2, 3, 4], 2))` → আশা ছিল \"[[1,2],[3,4]]\"");
});
test("[l21/mc2-tdd-chunk] ফল: chunk([1, 2, 3, 4, 5], 2)", () => {
  assert.strictEqual(evalIn(F("chunk.js"), "JSON.stringify(chunk([1, 2, 3, 4, 5], 2))").value, "[[1,2],[3,4],[5]]", "`JSON.stringify(chunk([1, 2, 3, 4, 5], 2))` → আশা ছিল \"[[1,2],[3,4],[5]]\"");
});
test("[l21/mc2-tdd-chunk] ফল: chunk([], 3)", () => {
  assert.strictEqual(evalIn(F("chunk.js"), "JSON.stringify(chunk([], 3))").value, "[]", "`JSON.stringify(chunk([], 3))` → আশা ছিল \"[]\"");
});
test("[l21/mc2-tdd-chunk] ফল: chunk([\"ক\", \"খ\", \"গ\"], 5)", () => {
  assert.strictEqual(evalIn(F("chunk.js"), "JSON.stringify(chunk([\"ক\", \"খ\", \"গ\"], 5))").value, "[[\"ক\",\"খ\",\"গ\"]]", "`JSON.stringify(chunk([\"ক\", \"খ\", \"গ\"], 5))` → আশা ছিল \"[[\\\"ক\\\",\\\"খ\\\",\\\"গ\\\"]]\"");
});
test("[l21/mc2-tdd-chunk] ফল: chunk([1], 0)-এর error", () => {
  assert.strictEqual(evalIn(F("chunk.js"), "(() => { try { chunk([1], 0); return \"error হয়নি\"; } catch (e) { return e.name; } })()").value, "RangeError", "`(() => { try { chunk([1], 0); return \"error হয়নি\"; } catch (e) { return e.name; } })()` → আশা ছিল \"RangeError\"");
});
