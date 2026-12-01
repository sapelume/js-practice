const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/16-unstair] ভুলে থামে: name=\"   \", boxes=2", () => {
  expectError(F("stair.js"), "নাম দিতে হবে", {"name": "   ", "boxes": 2});
});
test("[l11/16-unstair] ভুলে থামে: name=\"সুমি আপা\", boxes=0", () => {
  expectError(F("stair.js"), "বক্স এক থেকে বিশের মধ্যে হতে হবে", {"name": "সুমি আপা", "boxes": 0});
});
test("[l11/16-unstair] ভুলে থামে: name=\"সুমি আপা\", boxes=25", () => {
  expectError(F("stair.js"), "বক্স এক থেকে বিশের মধ্যে হতে হবে", {"name": "সুমি আপা", "boxes": 25});
});
test("[l11/16-unstair] ঠিক উত্তর: name=\"সুমি আপা\", boxes=2", () => {
  expectLines(F("stair.js"), ["অর্ডার নেওয়া হলো"], {"name": "সুমি আপা", "boxes": 2});
});
test("[l11/16-unstair] code-এর নিয়ম: কোনো if আরেকটা block-এর ভেতরে (ডানে সরান", () => {
  assert.doesNotMatch(source(F("stair.js")), /^[ \t]+if\s*\(/m, "কোনো if আরেকটা block-এর ভেতরে (ডানে সরানো) থাকবে না।");
});
