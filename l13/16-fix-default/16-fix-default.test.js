const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/16-fix-default] ফল: taskLine(\"বাজার করা\")", () => {
  expectCall(F("line.js"), "taskLine", ["বাজার করা"], "বাজার করা (medium)", { mustNotLog: true });
});
test("[l13/16-fix-default] ফল: taskLine(\"রান্না\", \"high\")", () => {
  expectCall(F("line.js"), "taskLine", ["রান্না", "high"], "রান্না (high)", { mustNotLog: true });
});
test("[l13/16-fix-default] ফল: validate(\"বাজার করা\")", () => {
  expectCall(F("line.js"), "validate", ["বাজার করা"], null, { mustNotLog: true });
});
test("[l13/16-fix-default] ফল: validate(\" \")", () => {
  expectCall(F("line.js"), "validate", [" "], "খালি", { mustNotLog: true });
});
test("[l13/16-fix-default] ফল: validate(\"অ\")", () => {
  expectCall(F("line.js"), "validate", ["অ"], "ছোট", { mustNotLog: true });
});
