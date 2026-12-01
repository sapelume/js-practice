const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/29-shortcut] output মেলে", () => {
  expectLines(F("shortcut.js"), ["7", "10"]);
});
test("[l10/29-shortcut] code-এর নিয়ম: ++, +=, -=, *= চারটাই ব্যবহার করো, ক্রমে", () => {
  assert.match(source(F("shortcut.js")), /\+\+[\s\S]*\+=[\s\S]*-=[\s\S]*\*=/, "++, +=, -=, *= চারটাই ব্যবহার করো, ক্রমে।");
});
