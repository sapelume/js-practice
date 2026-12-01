const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/29-days-left] ফল: daysLeft(\"2026-12-10\", \"2026-12-01\")", () => {
  assert.strictEqual(evalIn(F("daysleft.js"), "JSON.stringify(daysLeft(\"2026-12-10\", \"2026-12-01\"))").value, "9", "`JSON.stringify(daysLeft(\"2026-12-10\", \"2026-12-01\"))` → আশা ছিল \"9\"");
});
test("[l16/29-days-left] ফল: daysLeft(\"2026-12-01\", \"2026-12-01\")", () => {
  assert.strictEqual(evalIn(F("daysleft.js"), "JSON.stringify(daysLeft(\"2026-12-01\", \"2026-12-01\"))").value, "0", "`JSON.stringify(daysLeft(\"2026-12-01\", \"2026-12-01\"))` → আশা ছিল \"0\"");
});
test("[l16/29-days-left] ফল: daysLeft(\"2026-11-28\", \"2026-12-01\")", () => {
  assert.strictEqual(evalIn(F("daysleft.js"), "JSON.stringify(daysLeft(\"2026-11-28\", \"2026-12-01\"))").value, "-3", "`JSON.stringify(daysLeft(\"2026-11-28\", \"2026-12-01\"))` → আশা ছিল \"-3\"");
});
test("[l16/29-days-left] ফল: daysLeft(\"2027-01-01\", \"2026-12-31\")", () => {
  assert.strictEqual(evalIn(F("daysleft.js"), "JSON.stringify(daysLeft(\"2027-01-01\", \"2026-12-31\"))").value, "1", "`JSON.stringify(daysLeft(\"2027-01-01\", \"2026-12-31\"))` → আশা ছিল \"1\"");
});
