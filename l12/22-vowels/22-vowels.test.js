const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/22-vowels] ঠিক উত্তর: word=\"Sapelume\"", () => {
  expectLines(F("vowels.js"), ["vowel: 4"], {"word": "Sapelume"});
});
test("[l12/22-vowels] ঠিক উত্তর: word=\"RINA\"", () => {
  expectLines(F("vowels.js"), ["vowel: 2"], {"word": "RINA"});
});
test("[l12/22-vowels] ঠিক উত্তর: word=\"rhythm\"", () => {
  expectLines(F("vowels.js"), ["vowel: 0"], {"word": "rhythm"});
});
