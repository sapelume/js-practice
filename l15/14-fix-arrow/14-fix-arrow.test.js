const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/14-fix-arrow] ফল: task.label()", () => {
  assert.strictEqual(evalIn(F("label.js"), "task.label()").value, "বাজার করা: বাকি", "`task.label()` → আশা ছিল \"বাজার করা: বাকি\"");
});
test("[l15/14-fix-arrow] ফল: done = true হলে task.label()", () => {
  assert.strictEqual(evalIn(F("label.js"), "(() => { task.done = true; const r = task.label(); task.done = false; return r; })()").value, "বাজার করা: শেষ", "`(() => { task.done = true; const r = task.label(); task.done = false; return r; })()` → আশা ছিল \"বাজার করা: শেষ\"");
});
