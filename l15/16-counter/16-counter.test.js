const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/16-counter] ফল: reset(), তারপর তিনবার next()", () => {
  assert.strictEqual(evalIn(F("counter.js"), "(() => { counter.reset(); counter.next(); counter.next(); return counter.next(); })()").value, 3, "`(() => { counter.reset(); counter.next(); counter.next(); return counter.next(); })()` → আশা ছিল 3");
});
test("[l15/16-counter] ফল: দুবার next(), তারপর report()", () => {
  assert.strictEqual(evalIn(F("counter.js"), "(() => { counter.reset(); counter.next(); counter.next(); return counter.report(); })()").value, "আজ 2টা অর্ডার", "`(() => { counter.reset(); counter.next(); counter.next(); return counter.report(); })()` → আশা ছিল \"আজ 2টা অর্ডার\"");
});
