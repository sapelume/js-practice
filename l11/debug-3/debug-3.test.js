const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/debug-3] ঠিক উত্তর: boxes=2, discount=0, priority=\"high\"", () => {
  expectLines(F("checkout.js"), ["বক্স: 2", "ছাড়: 0 টাকা", "priority: high"], {"boxes": 2, "discount": 0, "priority": "high"});
});
test("[l11/debug-3] ভুলে থামে: boxes=0, discount=0, priority=\"high\"", () => {
  expectError(F("checkout.js"), "বক্স দিতে হবে", {"boxes": 0, "discount": 0, "priority": "high"});
});
test("[l11/debug-3] ঠিক উত্তর: boxes=2, discount=null, priority=\"low\"", () => {
  expectLines(F("checkout.js"), ["বক্স: 2", "ছাড়: 0 টাকা", "priority: low"], {"boxes": 2, "discount": null, "priority": "low"});
});
test("[l11/debug-3] ভুলে থামে: boxes=2, discount=30, priority=\"urgent\"", () => {
  expectError(F("checkout.js"), "priority ঠিক নয়", {"boxes": 2, "discount": 30, "priority": "urgent"});
});
