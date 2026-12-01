const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/32-format-bn] ফল: formatBn(\"2026-12-01\")", () => {
  assert.strictEqual(evalIn(F("formatbn.js"), "JSON.stringify(formatBn(\"2026-12-01\"))").value, "\"১ ডিসেম্বর, ২০২৬\"", "`JSON.stringify(formatBn(\"2026-12-01\"))` → আশা ছিল \"\\\"১ ডিসেম্বর, ২০২৬\\\"\"");
});
test("[l16/32-format-bn] ফল: formatBn(\"2027-03-26\")", () => {
  assert.strictEqual(evalIn(F("formatbn.js"), "JSON.stringify(formatBn(\"2027-03-26\"))").value, "\"২৬ মার্চ, ২০২৭\"", "`JSON.stringify(formatBn(\"2027-03-26\"))` → আশা ছিল \"\\\"২৬ মার্চ, ২০২৭\\\"\"");
});
test("[l16/32-format-bn] ফল: dueLabel({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": f", () => {
  assert.strictEqual(evalIn(F("formatbn.js"), "JSON.stringify(dueLabel({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, \"2026-12-04\"))").value, "\"3 দিন দেরি\"", "`JSON.stringify(dueLabel({\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-01\"}, \"2026-12-04\"))` → আশা ছিল \"\\\"3 দিন দেরি\\\"\"");
});
test("[l16/32-format-bn] ফল: dueLabel({\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\":", () => {
  assert.strictEqual(evalIn(F("formatbn.js"), "JSON.stringify(dueLabel({\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}, \"2026-12-05\"))").value, "\"5 দিন বাকি\"", "`JSON.stringify(dueLabel({\"id\": 4, \"title\": \"গ্যাসের বিল\", \"priority\": \"high\", \"done\": false, \"due\": \"2026-12-10\"}, \"2026-12-05\"))` → আশা ছিল \"\\\"5 দিন বাকি\\\"\"");
});
test("[l16/32-format-bn] ফল: dueLabel({\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\":", () => {
  assert.strictEqual(evalIn(F("formatbn.js"), "JSON.stringify(dueLabel({\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, \"2026-12-05\"))").value, "\"আজ শেষ তারিখ\"", "`JSON.stringify(dueLabel({\"id\": 3, \"title\": \"হিসাব মেলানো\", \"priority\": \"low\", \"done\": false, \"due\": \"2026-12-05\"}, \"2026-12-05\"))` → আশা ছিল \"\\\"আজ শেষ তারিখ\\\"\"");
});
test("[l16/32-format-bn] ফল: dueLabel({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": tr", () => {
  assert.strictEqual(evalIn(F("formatbn.js"), "JSON.stringify(dueLabel({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, \"2026-12-30\"))").value, "\"শেষ\"", "`JSON.stringify(dueLabel({\"id\": 2, \"title\": \"রান্না\", \"priority\": \"medium\", \"done\": true, \"due\": \"2026-12-02\"}, \"2026-12-30\"))` → আশা ছিল \"\\\"শেষ\\\"\"");
});
