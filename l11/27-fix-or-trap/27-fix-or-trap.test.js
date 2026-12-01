const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/27-fix-or-trap] ভুলে থামে: title=\"বাজার থেকে মুরগি আনা\", priority=\"urgent\"", () => {
  expectError(F("ortrap.js"), "priority হবে low, medium বা high", {"title": "বাজার থেকে মুরগি আনা", "priority": "urgent"});
});
test("[l11/27-fix-or-trap] ঠিক উত্তর: title=\"বাজার থেকে মুরগি আনা\", priority=\"high\"", () => {
  expectLines(F("ortrap.js"), ["যোগ হলো: বাজার থেকে মুরগি আনা (high)"], {"title": "বাজার থেকে মুরগি আনা", "priority": "high"});
});
