const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/08-undo] ফল: (() => { const h = []; record(h, 'যোগ'); record(h, 'মোছা'); return [un", () => {
  assert.strictEqual(evalIn(F("undo.js"), "(() => { const h = []; record(h, 'যোগ'); record(h, 'মোছা'); return [undo(h), undo(h), undo(h)].join('|'); })()").value, "বাতিল: মোছা|বাতিল: যোগ|বাতিল করার কিছু নেই", "`(() => { const h = []; record(h, 'যোগ'); record(h, 'মোছা'); return [undo(h), undo(h), undo(h)].join('|'); })()` → আশা ছিল \"বাতিল: মোছা|বাতিল: যোগ|বাতিল করার কিছু নেই\"");
});
