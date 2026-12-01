const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/18-report] ফল: report({\"বাজার\": 5000, \"গ্যাস\": 1200, \"প্যাকেট\": 300})", () => {
  assert.strictEqual(evalIn(F("report.js"), "JSON.stringify(report({\"বাজার\": 5000, \"গ্যাস\": 1200, \"প্যাকেট\": 300}))").value, "\"বাজার: ৳5000\\nগ্যাস: ৳1200\\nপ্যাকেট: ৳300\"", "`JSON.stringify(report({\"বাজার\": 5000, \"গ্যাস\": 1200, \"প্যাকেট\": 300}))` → আশা ছিল \"\\\"বাজার: ৳5000\\\\nগ্যাস: ৳1200\\\\nপ্যাকেট: ৳300\\\"\"");
});
test("[l15/18-report] ফল: report({})", () => {
  assert.strictEqual(evalIn(F("report.js"), "JSON.stringify(report({}))").value, "\"এই মাসে কোনো খরচ নেই\"", "`JSON.stringify(report({}))` → আশা ছিল \"\\\"এই মাসে কোনো খরচ নেই\\\"\"");
});
