const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/debug-3] ফল: monthTotal([{\"date\": \"2026-12-05\", \"qty\": 2, \"price\": 100}, {\"date\": \"", () => {
  assert.strictEqual(evalIn(F("monthly.js"), "JSON.stringify(monthTotal([{\"date\": \"2026-12-05\", \"qty\": 2, \"price\": 100}, {\"date\": \"2026-11-30\", \"qty\": 1, \"price\": 50}, {\"date\": \"2026-12-20\", \"qty\": 1, \"price\": 70}], 2026, 12))").value, "270", "`JSON.stringify(monthTotal([{\"date\": \"2026-12-05\", \"qty\": 2, \"price\": 100}, {\"date\": \"2026-11-30\", \"qty\": 1, \"price\": 50}, {\"date\": \"2026-12-20\", \"qty\": 1, \"price\": 70}], 2026, 12))` → আশা ছিল \"270\"");
});
test("[l16/debug-3] ফল: monthTotal([{\"date\": \"2026-11-30\", \"qty\": 1, \"price\": 50}], 2026, 11)", () => {
  assert.strictEqual(evalIn(F("monthly.js"), "JSON.stringify(monthTotal([{\"date\": \"2026-11-30\", \"qty\": 1, \"price\": 50}], 2026, 11))").value, "50", "`JSON.stringify(monthTotal([{\"date\": \"2026-11-30\", \"qty\": 1, \"price\": 50}], 2026, 11))` → আশা ছিল \"50\"");
});
test("[l16/debug-3] ফল: monthTotal([], 2026, 12)", () => {
  assert.strictEqual(evalIn(F("monthly.js"), "JSON.stringify(monthTotal([], 2026, 12))").value, "0", "`JSON.stringify(monthTotal([], 2026, 12))` → আশা ছিল \"0\"");
});
