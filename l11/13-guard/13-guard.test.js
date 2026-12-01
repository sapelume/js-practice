const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/13-guard] ভুলে থামে: name=\"   \", boxes=2", () => {
  expectError(F("guard.js"), "নাম দিতে হবে", {"name": "   ", "boxes": 2});
});
test("[l11/13-guard] ভুলে থামে: name=\"সুমি আপা\", boxes=0", () => {
  expectError(F("guard.js"), "বক্স এক থেকে বিশের মধ্যে হতে হবে", {"name": "সুমি আপা", "boxes": 0});
});
test("[l11/13-guard] ভুলে থামে: name=\"সুমি আপা\", boxes=25", () => {
  expectError(F("guard.js"), "বক্স এক থেকে বিশের মধ্যে হতে হবে", {"name": "সুমি আপা", "boxes": 25});
});
test("[l11/13-guard] ঠিক উত্তর: name=\"সুমি আপা\", boxes=2", () => {
  expectLines(F("guard.js"), ["অর্ডার নেওয়া হলো"], {"name": "সুমি আপা", "boxes": 2});
});
