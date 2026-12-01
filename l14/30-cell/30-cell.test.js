const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/30-cell] ফল: cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 2, 3)", () => {
  assert.strictEqual(evalIn(F("cell.js"), "JSON.stringify(cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 2, 3))").value, "5", "`JSON.stringify(cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 2, 3))` → আশা ছিল \"5\"");
});
test("[l14/30-cell] ফল: cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 1, 1)", () => {
  assert.strictEqual(evalIn(F("cell.js"), "JSON.stringify(cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 1, 1))").value, "5", "`JSON.stringify(cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 1, 1))` → আশা ছিল \"5\"");
});
test("[l14/30-cell] ফল: cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 8, 1)", () => {
  assert.strictEqual(evalIn(F("cell.js"), "JSON.stringify(cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 8, 1))").value, "null", "`JSON.stringify(cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 8, 1))` → আশা ছিল \"null\"");
});
test("[l14/30-cell] ফল: cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 1, 9)", () => {
  assert.strictEqual(evalIn(F("cell.js"), "JSON.stringify(cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 1, 9))").value, "null", "`JSON.stringify(cell([[5, 4, 3], [6, 4, 5], [4, 5, 6]], 1, 9))` → আশা ছিল \"null\"");
});
