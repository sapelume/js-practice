const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/debug-1] ঠিক উত্তর: ", () => {
  expectLines(F("ages.js"), ["বাদ: বয়স পূর্ণ সংখ্যা নয়: abc", "গড় বয়স: 32.5"], {});
});
test("[l18/debug-1] code-এর নিয়ম: throw new Error, শুধু লেখা নয়।", () => {
  assert.match(source(F("ages.js")), /throw\s+new\s+Error/, "throw new Error, শুধু লেখা নয়।");
});
test("[l18/debug-1] code-এর নিয়ম: খালি catch থাকবে না।", () => {
  assert.doesNotMatch(source(F("ages.js")), /catch\s*(\(\s*\w*\s*\))?\s*\{\s*\}/, "খালি catch থাকবে না।");
});
