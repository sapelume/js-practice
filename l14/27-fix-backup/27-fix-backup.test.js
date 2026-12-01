const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/27-fix-backup] ফল: (() => { const t = ['ক', 'খ']; const b = makeBackup(t); t.push('গ'); r", () => {
  assert.strictEqual(evalIn(F("backup.js"), "(() => { const t = ['ক', 'খ']; const b = makeBackup(t); t.push('গ'); return JSON.stringify(b); })()").value, "[\"ক\",\"খ\"]", "`(() => { const t = ['ক', 'খ']; const b = makeBackup(t); t.push('গ'); return JSON.stringify(b); })()` → আশা ছিল \"[\\\"ক\\\",\\\"খ\\\"]\"");
});
test("[l14/27-fix-backup] ফল: (() => { const t = []; return makeBackup(t) === t; })()", () => {
  assert.strictEqual(evalIn(F("backup.js"), "(() => { const t = []; return makeBackup(t) === t; })()").value, false, "`(() => { const t = []; return makeBackup(t) === t; })()` → আশা ছিল false");
});
