const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/25-validate] ভুলে থামে: title=\"   \", priority=\"high\"", () => {
  expectError(F("validate.js"), "title খালি রাখা যাবে না", {"title": "   ", "priority": "high"});
});
test("[l11/25-validate] ভুলে থামে: title=\" অ\", priority=\"high\"", () => {
  expectError(F("validate.js"), "title অন্তত 3 অক্ষরের হতে হবে", {"title": " অ", "priority": "high"});
});
test("[l11/25-validate] ভুলে থামে: title=\"বাজার থেকে মুরগি আনা\", priority=\"urgent\"", () => {
  expectError(F("validate.js"), "priority হবে low, medium বা high", {"title": "বাজার থেকে মুরগি আনা", "priority": "urgent"});
});
test("[l11/25-validate] ঠিক উত্তর: title=\"বাজার থেকে মুরগি আনা\", priority=\"high\"", () => {
  expectLines(F("validate.js"), ["যোগ হলো: বাজার থেকে মুরগি আনা (high)"], {"title": "বাজার থেকে মুরগি আনা", "priority": "high"});
});
