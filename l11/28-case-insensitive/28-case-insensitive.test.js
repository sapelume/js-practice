const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/28-case-insensitive] ঠিক উত্তর: title=\"বাজার করা\", priority=\"HIGH\"", () => {
  expectLines(F("anycase.js"), ["যোগ হলো: বাজার করা (high)"], {"title": "বাজার করা", "priority": "HIGH"});
});
test("[l11/28-case-insensitive] ঠিক উত্তর: title=\"বাজার করা\", priority=\"Medium\"", () => {
  expectLines(F("anycase.js"), ["যোগ হলো: বাজার করা (medium)"], {"title": "বাজার করা", "priority": "Medium"});
});
test("[l11/28-case-insensitive] ভুলে থামে: title=\"বাজার করা\", priority=\"URGENT\"", () => {
  expectError(F("anycase.js"), "priority হবে low, medium বা high", {"title": "বাজার করা", "priority": "URGENT"});
});
