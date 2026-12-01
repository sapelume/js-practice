const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/04-menu] দেখায়: showItems()", () => {
  expectLogs(F("menu.js"), "showItems()", ["ভাত-মুরগি 120", "খিচুড়ি 100", "পায়েস 40"]);
});
test("[l13/04-menu] ঠিক উত্তর: ", () => {
  expectLines(F("menu.js"), ["***************", "ভাত-মুরগি 120", "খিচুড়ি 100", "পায়েস 40", "***************"], {});
});
test("[l13/04-menu] code-এর নিয়ম: showBoard function লাগবে।", () => {
  assert.match(source(F("menu.js")), /function\s+showBoard/, "showBoard function লাগবে।");
});
