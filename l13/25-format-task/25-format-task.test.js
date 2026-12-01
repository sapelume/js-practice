const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/25-format-task] ফল: formatTask(1, \"বাজার করা\", true)", () => {
  expectCall(F("formattask.js"), "formatTask", [1, "বাজার করা", true], "1. [x] বাজার করা", { mustNotLog: true });
});
test("[l13/25-format-task] ফল: formatTask(2, \"রান্না\", false)", () => {
  expectCall(F("formattask.js"), "formatTask", [2, "রান্না", false], "2. [ ] রান্না", { mustNotLog: true });
});
test("[l13/25-format-task] ফল: formatTask(10, \"ডেলিভারি\", true)", () => {
  expectCall(F("formattask.js"), "formatTask", [10, "ডেলিভারি", true], "10. [x] ডেলিভারি", { mustNotLog: true });
});
