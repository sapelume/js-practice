const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/debug-3] ফল: bill(2)", () => {
  expectCall(F("ids2.js"), "bill", [2], 240, { mustNotLog: true });
});
test("[l13/debug-3] ফল: অর্ডার দুবার, task একবার, আবার অর্ডার", () => {
  assert.strictEqual(evalIn(F("ids2.js"), "[nextOrder(), nextOrder(), nextTask(), nextOrder()].join(\",\")").value, "ORD-1,ORD-2,T-1,ORD-3", "`[nextOrder(), nextOrder(), nextTask(), nextOrder()].join(\",\")` → আশা ছিল \"ORD-1,ORD-2,T-1,ORD-3\"");
});
test("[l13/debug-3] ফল: bill মাঝে ডাকলেও task-এর গোনা ঠিক থাকে", () => {
  assert.strictEqual(evalIn(F("ids2.js"), "(() => { const a = nextTask(); bill(5); return a + \"|\" + nextTask(); })()").value, "T-1|T-2", "`(() => { const a = nextTask(); bill(5); return a + \"|\" + nextTask(); })()` → আশা ছিল \"T-1|T-2\"");
});
