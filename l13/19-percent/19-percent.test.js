const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/19-percent] ফল: percentDone(3, 5)", () => {
  expectCall(F("percent.js"), "percentDone", [3, 5], 60, { mustNotLog: true });
});
test("[l13/19-percent] ফল: percentDone(1, 3)", () => {
  expectCall(F("percent.js"), "percentDone", [1, 3], 33, { mustNotLog: true });
});
test("[l13/19-percent] ফল: percentDone(0, 0)", () => {
  expectCall(F("percent.js"), "percentDone", [0, 0], 0, { mustNotLog: true });
});
test("[l13/19-percent] ফল: percentDone(0, 4)", () => {
  expectCall(F("percent.js"), "percentDone", [0, 4], 0, { mustNotLog: true });
});
test("[l13/19-percent] ফল: percentDone(4, 4)", () => {
  expectCall(F("percent.js"), "percentDone", [4, 4], 100, { mustNotLog: true });
});
test("[l13/19-percent] code-এর নিয়ম: arrow দিয়ে লেখো।", () => {
  assert.match(source(F("percent.js")), /=>/, "arrow দিয়ে লেখো।");
});
