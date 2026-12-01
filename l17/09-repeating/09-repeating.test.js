const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/09-repeating] ফল: new RepeatingTask(\"গাছে পানি\", 1).describe()", () => {
  assert.strictEqual(evalIn(F("repeating.js"), "new RepeatingTask(\"গাছে পানি\", 1).describe()").value, "গাছে পানি: প্রতি 1 দিনে", "`new RepeatingTask(\"গাছে পানি\", 1).describe()` → আশা ছিল \"গাছে পানি: প্রতি 1 দিনে\"");
});
test("[l17/09-repeating] ফল: new RepeatingTask(\"বিল দেওয়া\", 30).describe()", () => {
  assert.strictEqual(evalIn(F("repeating.js"), "new RepeatingTask(\"বিল দেওয়া\", 30).describe()").value, "বিল দেওয়া: প্রতি 30 দিনে", "`new RepeatingTask(\"বিল দেওয়া\", 30).describe()` → আশা ছিল \"বিল দেওয়া: প্রতি 30 দিনে\"");
});
test("[l17/09-repeating] ফল: new RepeatingTask(\"ঘর মোছা\", 7).done", () => {
  assert.strictEqual(evalIn(F("repeating.js"), "new RepeatingTask(\"ঘর মোছা\", 7).done").value, false, "`new RepeatingTask(\"ঘর মোছা\", 7).done` → আশা ছিল false");
});
test("[l17/09-repeating] ফল: new RepeatingTask(\"ওষুধ\", 1) instanceof Task", () => {
  assert.strictEqual(evalIn(F("repeating.js"), "new RepeatingTask(\"ওষুধ\", 1) instanceof Task").value, true, "`new RepeatingTask(\"ওষুধ\", 1) instanceof Task` → আশা ছিল true");
});
test("[l17/09-repeating] code-এর নিয়ম: RepeatingTask Task থেকে extends করবে।", () => {
  assert.match(source(F("repeating.js")), /extends\s+Task/, "RepeatingTask Task থেকে extends করবে।");
});
test("[l17/09-repeating] code-এর নিয়ম: constructor-এ super(...) ডাকো।", () => {
  assert.match(source(F("repeating.js")), /super\s*\(/, "constructor-এ super(...) ডাকো।");
});
