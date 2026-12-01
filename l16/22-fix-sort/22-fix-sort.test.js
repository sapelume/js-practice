const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/22-fix-sort] ফল: ranked(a), যেখানে a = [95, 100, 9, 40]", () => {
  assert.strictEqual(evalIn(F("fixsort.js"), "(() => { const a = [95, 100, 9, 40]; const r = ranked(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[[100,95,40,9],[95,100,9,40]]", "`(() => { const a = [95, 100, 9, 40]; const r = ranked(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[[100,95,40,9],[95,100,9,40]]\"");
});
