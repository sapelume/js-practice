const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/mc3-by-day] ফল: salesByDay([{\"date\": \"2026-12-02\", \"qty\": 1, \"price\": 150}, {\"date\": \"", () => {
  assert.strictEqual(evalIn(F("byday.js"), "JSON.stringify(salesByDay([{\"date\": \"2026-12-02\", \"qty\": 1, \"price\": 150}, {\"date\": \"2026-12-01\", \"qty\": 2, \"price\": 120}, {\"date\": \"2026-12-02\", \"qty\": 3, \"price\": 100}]))").value, "[[\"2026-12-01\",240],[\"2026-12-02\",450]]", "`JSON.stringify(salesByDay([{\"date\": \"2026-12-02\", \"qty\": 1, \"price\": 150}, {\"date\": \"2026-12-01\", \"qty\": 2, \"price\": 120}, {\"date\": \"2026-12-02\", \"qty\": 3, \"price\": 100}]))` → আশা ছিল \"[[\\\"2026-12-01\\\",240],[\\\"2026-12-02\\\",450]]\"");
});
test("[l16/mc3-by-day] ফল: salesByDay([])", () => {
  assert.strictEqual(evalIn(F("byday.js"), "JSON.stringify(salesByDay([]))").value, "[]", "`JSON.stringify(salesByDay([]))` → আশা ছিল \"[]\"");
});
