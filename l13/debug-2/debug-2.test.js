const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/debug-2] ফল: taskLine(\"বাজার করা\")", () => {
  expectCall(F("tasks.js"), "taskLine", ["বাজার করা"], "বাজার করা (medium)", { mustNotLog: true });
});
test("[l13/debug-2] ফল: taskLine(\"রান্না\", \"high\")", () => {
  expectCall(F("tasks.js"), "taskLine", ["রান্না", "high"], "রান্না (high)", { mustNotLog: true });
});
test("[l13/debug-2] ফল: percent(3, 5)", () => {
  expectCall(F("tasks.js"), "percent", [3, 5], 60, { mustNotLog: true });
});
test("[l13/debug-2] ফল: check(\"বাজার করা\")", () => {
  expectCall(F("tasks.js"), "check", ["বাজার করা"], null, { mustNotLog: true });
});
test("[l13/debug-2] ফল: check(\"অ\")", () => {
  expectCall(F("tasks.js"), "check", ["অ"], "ছোট", { mustNotLog: true });
});
