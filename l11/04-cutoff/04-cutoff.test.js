const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/04-cutoff] ঠিক উত্তর: hour=13, boxes=2", () => {
  expectLines(F("cutoff.js"), ["আজ আর না"], {"hour": 13, "boxes": 2});
});
test("[l11/04-cutoff] ঠিক উত্তর: hour=11, boxes=2", () => {
  expectLines(F("cutoff.js"), ["অর্ডার নেব"], {"hour": 11, "boxes": 2});
});
test("[l11/04-cutoff] ঠিক উত্তর: hour=11, boxes=0", () => {
  expectLines(F("cutoff.js"), ["আজ আর না"], {"hour": 11, "boxes": 0});
});
test("[l11/04-cutoff] ঠিক উত্তর: hour=11, boxes=21", () => {
  expectLines(F("cutoff.js"), ["আজ আর না"], {"hour": 11, "boxes": 21});
});
test("[l11/04-cutoff] ঠিক উত্তর: hour=12, boxes=5", () => {
  expectLines(F("cutoff.js"), ["আজ আর না"], {"hour": 12, "boxes": 5});
});
