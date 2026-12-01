const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/14-phone-guard] ভুলে থামে: name=\"   \", boxes=2", () => {
  expectError(F("guard3.js"), "নাম দিতে হবে", {"name": "   ", "boxes": 2});
});
test("[l11/14-phone-guard] ভুলে থামে: name=\"সুমি আপা\", boxes=0", () => {
  expectError(F("guard3.js"), "বক্স এক থেকে বিশের মধ্যে হতে হবে", {"name": "সুমি আপা", "boxes": 0});
});
test("[l11/14-phone-guard] ভুলে থামে: name=\"সুমি আপা\", boxes=25", () => {
  expectError(F("guard3.js"), "বক্স এক থেকে বিশের মধ্যে হতে হবে", {"name": "সুমি আপা", "boxes": 25});
});
test("[l11/14-phone-guard] ভুলে থামে: name=\"সুমি আপা\", boxes=2, phone=\"  \"", () => {
  expectError(F("guard3.js"), "phone নম্বর দিতে হবে", {"name": "সুমি আপা", "boxes": 2, "phone": "  "});
});
test("[l11/14-phone-guard] ঠিক উত্তর: name=\"সুমি আপা\", boxes=2, phone=\"01712345678\"", () => {
  expectLines(F("guard3.js"), ["অর্ডার নেওয়া হলো"], {"name": "সুমি আপা", "boxes": 2, "phone": "01712345678"});
});
