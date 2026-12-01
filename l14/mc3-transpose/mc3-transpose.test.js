const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/mc3-transpose] ফল: transpose([[1, 2, 3], [4, 5, 6]])", () => {
  assert.strictEqual(evalIn(F("transpose.js"), "JSON.stringify(transpose([[1, 2, 3], [4, 5, 6]]))").value, "[[1,4],[2,5],[3,6]]", "`JSON.stringify(transpose([[1, 2, 3], [4, 5, 6]]))` → আশা ছিল \"[[1,4],[2,5],[3,6]]\"");
});
test("[l14/mc3-transpose] ফল: transpose([])", () => {
  assert.strictEqual(evalIn(F("transpose.js"), "JSON.stringify(transpose([]))").value, "[]", "`JSON.stringify(transpose([]))` → আশা ছিল \"[]\"");
});
test("[l14/mc3-transpose] ফল: transpose([[7]])", () => {
  assert.strictEqual(evalIn(F("transpose.js"), "JSON.stringify(transpose([[7]]))").value, "[[7]]", "`JSON.stringify(transpose([[7]]))` → আশা ছিল \"[[7]]\"");
});
