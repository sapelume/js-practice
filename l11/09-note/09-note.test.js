const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/09-note] ঠিক উত্তর: note=\"ঝাল কম\"", () => {
  expectLines(F("note.js"), ["নোট: ঝাল কম"], {"note": "ঝাল কম"});
});
test("[l11/09-note] ঠিক উত্তর: note=\"  ভাত কম  \"", () => {
  expectLines(F("note.js"), ["নোট: ভাত কম"], {"note": "  ভাত কম  "});
});
test("[l11/09-note] ঠিক উত্তর: note=\"\"", () => {
  expectLines(F("note.js"), ["কোনো নোট নেই"], {"note": ""});
});
test("[l11/09-note] ঠিক উত্তর: note=\"   \"", () => {
  expectLines(F("note.js"), ["কোনো নোট নেই"], {"note": "   "});
});
