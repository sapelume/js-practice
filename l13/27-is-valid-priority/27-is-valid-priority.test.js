const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/27-is-valid-priority] ফল: isValidPriority(\"low\")", () => {
  expectCall(F("priority.js"), "isValidPriority", ["low"], true, { mustNotLog: true });
});
test("[l13/27-is-valid-priority] ফল: isValidPriority(\"High\")", () => {
  expectCall(F("priority.js"), "isValidPriority", ["High"], true, { mustNotLog: true });
});
test("[l13/27-is-valid-priority] ফল: isValidPriority(\"urgent\")", () => {
  expectCall(F("priority.js"), "isValidPriority", ["urgent"], false, { mustNotLog: true });
});
test("[l13/27-is-valid-priority] ফল: isValidPriority(\"\")", () => {
  expectCall(F("priority.js"), "isValidPriority", [""], false, { mustNotLog: true });
});
test("[l13/27-is-valid-priority] ফল: validatePriority(\"medium\")", () => {
  expectCall(F("priority.js"), "validatePriority", ["medium"], null, { mustNotLog: true });
});
test("[l13/27-is-valid-priority] ফল: validatePriority(\"urgent\")", () => {
  expectCall(F("priority.js"), "validatePriority", ["urgent"], "priority হবে low, medium বা high", { mustNotLog: true });
});
