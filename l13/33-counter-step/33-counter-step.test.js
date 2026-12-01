const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/33-counter-step] ফল: makeCounter(100, 5) তিনবার", () => {
  assert.strictEqual(evalIn(F("counter.js"), "(() => { const c = makeCounter(100, 5); return [c(), c(), c()].join(\",\"); })()").value, "100,105,110", "`(() => { const c = makeCounter(100, 5); return [c(), c(), c()].join(\",\"); })()` → আশা ছিল \"100,105,110\"");
});
test("[l13/33-counter-step] ফল: default ধাপ", () => {
  assert.strictEqual(evalIn(F("counter.js"), "(() => { const c = makeCounter(1); return [c(), c()].join(\",\"); })()").value, "1,2", "`(() => { const c = makeCounter(1); return [c(), c()].join(\",\"); })()` → আশা ছিল \"1,2\"");
});
test("[l13/33-counter-step] ফল: দুটো আলাদা counter", () => {
  assert.strictEqual(evalIn(F("counter.js"), "(() => { const a = makeCounter(0, 10); const b = makeCounter(0, 2); a(); return [a(), b()].join(\",\"); })()").value, "10,0", "`(() => { const a = makeCounter(0, 10); const b = makeCounter(0, 2); a(); return [a(), b()].join(\",\"); })()` → আশা ছিল \"10,0\"");
});
