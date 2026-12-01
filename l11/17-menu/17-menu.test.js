const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/17-menu] ঠিক উত্তর: day=\"শনি\"", () => {
  expectLines(F("menu.js"), ["খিচুড়ি"], {"day": "শনি"});
});
test("[l11/17-menu] ঠিক উত্তর: day=\"রবি\"", () => {
  expectLines(F("menu.js"), ["মুরগি ভাত"], {"day": "রবি"});
});
test("[l11/17-menu] ঠিক উত্তর: day=\"সোম\"", () => {
  expectLines(F("menu.js"), ["মাছ ভাত"], {"day": "সোম"});
});
test("[l11/17-menu] ঠিক উত্তর: day=\"মঙ্গল\"", () => {
  expectLines(F("menu.js"), ["ডাল ভাত"], {"day": "মঙ্গল"});
});
test("[l11/17-menu] code-এর নিয়ম: switch দিয়ে লেখো।", () => {
  assert.match(source(F("menu.js")), /switch\s*\(/, "switch দিয়ে লেখো।");
});
