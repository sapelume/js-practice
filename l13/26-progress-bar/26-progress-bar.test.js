const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/26-progress-bar] ফল: progressBar(3, 5)", () => {
  expectCall(F("bar.js"), "progressBar", [3, 5], "[######----] 60%", { mustNotLog: true });
});
test("[l13/26-progress-bar] ফল: progressBar(0, 5)", () => {
  expectCall(F("bar.js"), "progressBar", [0, 5], "[----------] 0%", { mustNotLog: true });
});
test("[l13/26-progress-bar] ফল: progressBar(5, 5)", () => {
  expectCall(F("bar.js"), "progressBar", [5, 5], "[##########] 100%", { mustNotLog: true });
});
test("[l13/26-progress-bar] ফল: progressBar(1, 4, 8)", () => {
  expectCall(F("bar.js"), "progressBar", [1, 4, 8], "[##------] 25%", { mustNotLog: true });
});
test("[l13/26-progress-bar] ফল: progressBar(0, 0)", () => {
  expectCall(F("bar.js"), "progressBar", [0, 0], "[----------] 0%", { mustNotLog: true });
});
test("[l13/26-progress-bar] code-এর নিয়ম: progressBar-এর ভেতরে percentDone ডাকো।", () => {
  assert.match(source(F("bar.js")), /progressBar[\s\S]*percentDone\(|percentDone\([\s\S]*function progressBar/, "progressBar-এর ভেতরে percentDone ডাকো।");
});
