const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/22-note-default] ঠিক উত্তর: note=null", () => {
  expectLines(F("notedef.js"), ["কোনো নোট নেই"], {"note": null});
});
test("[l11/22-note-default] ঠিক উত্তর: note=\"  ঝাল কম \"", () => {
  expectLines(F("notedef.js"), ["ঝাল কম"], {"note": "  ঝাল কম "});
});
test("[l11/22-note-default] code-এর নিয়ম: ?. আর ?? দুটোই ব্যবহার করো।", () => {
  assert.match(source(F("notedef.js")), /\?\.[\s\S]*\?\?/, "?. আর ?? দুটোই ব্যবহার করো।");
});
