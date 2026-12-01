const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/04-describe] ফল: describe({\"title\": \"বাজার করা\", \"priority\": \"high\"})", () => {
  expectCall(F("describe.js"), "describe", [{"title": "বাজার করা", "priority": "high"}], "বাজার করা (high)", { mustNotLog: true });
});
test("[l18/04-describe] ফল: describe({\"title\": \"রান্না\"})", () => {
  expectCall(F("describe.js"), "describe", [{"title": "রান্না"}], "রান্না (medium)", { mustNotLog: true });
});
test("[l18/04-describe] ফল: describe({\"priority\": \"low\"})", () => {
  expectCall(F("describe.js"), "describe", [{"priority": "low"}], "(নাম নেই) (low)", { mustNotLog: true });
});
test("[l18/04-describe] ফল: describe({\"title\": \"\", \"priority\": \"high\"})", () => {
  expectCall(F("describe.js"), "describe", [{"title": "", "priority": "high"}], "(নাম নেই) (high)", { mustNotLog: true });
});
test("[l18/04-describe] ফল: describe(null)", () => {
  expectCall(F("describe.js"), "describe", [null], "(নাম নেই) (medium)", { mustNotLog: true });
});
test("[l18/04-describe] ফল: describe({})", () => {
  expectCall(F("describe.js"), "describe", [{}], "(নাম নেই) (medium)", { mustNotLog: true });
});
test("[l18/04-describe] ফল: describe(undefined)", () => {
  assert.strictEqual(evalIn(F("describe.js"), "describe(undefined)").value, "(নাম নেই) (medium)", "`describe(undefined)` → আশা ছিল \"(নাম নেই) (medium)\"");
});
