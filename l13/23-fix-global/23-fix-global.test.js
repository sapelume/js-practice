const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/23-fix-global] ফল: dayTotal(3)", () => {
  expectCall(F("week.js"), "dayTotal", [3], 360, { mustNotLog: true });
});
test("[l13/23-fix-global] ফল: dayTotal(0)", () => {
  expectCall(F("week.js"), "dayTotal", [0], 0, { mustNotLog: true });
});
test("[l13/23-fix-global] ফল: dayTotal(3) ডাকলে বাইরের total বদলায় না", () => {
  assert.strictEqual(evalIn(F("week.js"), "(() => { const before = total; dayTotal(3); return total === before; })()").value, true, "`(() => { const before = total; dayTotal(3); return total === before; })()` → আশা ছিল true");
});
test("[l13/23-fix-global] ঠিক উত্তর: ", () => {
  expectLines(F("week.js"), ["সপ্তাহের মোট 1440 টাকা"], {});
});
