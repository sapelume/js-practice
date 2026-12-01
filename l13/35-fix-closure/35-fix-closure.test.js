const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/35-fix-closure] ফল: একই generator দুবার", () => {
  assert.strictEqual(evalIn(F("orderids.js"), "(() => { const n = makeIdGenerator(\"T\"); n(); return n(); })()").value, "T-2", "`(() => { const n = makeIdGenerator(\"T\"); n(); return n(); })()` → আশা ছিল \"T-2\"");
});
test("[l13/35-fix-closure] ঠিক উত্তর: ", () => {
  expectLines(F("orderids.js"), ["ORD-1", "ORD-2", "ORD-3"], {});
});
