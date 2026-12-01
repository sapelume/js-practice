const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/01-header] দেখায়: printLine()", () => {
  expectLogs(F("header.js"), "printLine()", ["===================="]);
});
test("[l13/01-header] দেখায়: showHeader()", () => {
  expectLogs(F("header.js"), "showHeader()", ["====================", "রিনার টিফিন", "===================="]);
});
test("[l13/01-header] ঠিক উত্তর: ", () => {
  expectLines(F("header.js"), ["====================", "রিনার টিফিন", "====================", "====================", "রিনার টিফিন", "===================="], {});
});
test("[l13/01-header] code-এর নিয়ম: showHeader function দিয়ে লেখো।", () => {
  assert.match(source(F("header.js")), /function\s+showHeader/, "showHeader function দিয়ে লেখো।");
});
