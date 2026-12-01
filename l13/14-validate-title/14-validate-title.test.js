const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/14-validate-title] ফল: validateTitle(\"   \")", () => {
  expectCall(F("validate.js"), "validateTitle", ["   "], "title খালি রাখা যাবে না", { mustNotLog: true });
});
test("[l13/14-validate-title] ফল: validateTitle(\" অ \")", () => {
  expectCall(F("validate.js"), "validateTitle", [" অ "], "title অন্তত 3 অক্ষরের হতে হবে", { mustNotLog: true });
});
test("[l13/14-validate-title] ফল: validateTitle(\"বাজার করা\")", () => {
  expectCall(F("validate.js"), "validateTitle", ["বাজার করা"], null, { mustNotLog: true });
});
test("[l13/14-validate-title] ফল: validateTitle(\"ab\")", () => {
  expectCall(F("validate.js"), "validateTitle", ["ab"], "title অন্তত 3 অক্ষরের হতে হবে", { mustNotLog: true });
});
test("[l13/14-validate-title] ফল: validateTitle(\"abc\")", () => {
  expectCall(F("validate.js"), "validateTitle", ["abc"], null, { mustNotLog: true });
});
test("[l13/14-validate-title] ফল: validateTitle(\"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\")", () => {
  expectCall(F("validate.js"), "validateTitle", ["xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"], null, { mustNotLog: true });
});
test("[l13/14-validate-title] ফল: validateTitle(\"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\")", () => {
  expectCall(F("validate.js"), "validateTitle", ["xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"], "title 60 অক্ষরের মধ্যে রাখো", { mustNotLog: true });
});
test("[l13/14-validate-title] code-এর নিয়ম: function-এর ভেতরে process.exit নয়; শুধু", () => {
  assert.doesNotMatch(source(F("validate.js")), /process\.exit/, "function-এর ভেতরে process.exit নয়; শুধু return।");
});
