const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/26-max-length] ভুলে থামে: title=\"   \", priority=\"high\"", () => {
  expectError(F("maxlen.js"), "title খালি রাখা যাবে না", {"title": "   ", "priority": "high"});
});
test("[l11/26-max-length] ভুলে থামে: title=\" অ\", priority=\"high\"", () => {
  expectError(F("maxlen.js"), "title অন্তত 3 অক্ষরের হতে হবে", {"title": " অ", "priority": "high"});
});
test("[l11/26-max-length] ভুলে থামে: title=\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\", priority=\"low\"", () => {
  expectError(F("maxlen.js"), "title 60 অক্ষরের মধ্যে রাখো", {"title": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", "priority": "low"});
});
test("[l11/26-max-length] ঠিক উত্তর: title=\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\", priority=\"low\"", () => {
  expectLines(F("maxlen.js"), ["যোগ হলো: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa (low)"], {"title": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", "priority": "low"});
});
