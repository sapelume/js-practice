const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/24-palindrome] ঠিক উত্তর: word=\"level\"", () => {
  expectLines(F("palindrome.js"), ["true"], {"word": "level"});
});
test("[l12/24-palindrome] ঠিক উত্তর: word=\"Madam\"", () => {
  expectLines(F("palindrome.js"), ["true"], {"word": "Madam"});
});
test("[l12/24-palindrome] ঠিক উত্তর: word=\"tiffin\"", () => {
  expectLines(F("palindrome.js"), ["false"], {"word": "tiffin"});
});
test("[l12/24-palindrome] ঠিক উত্তর: word=\"a\"", () => {
  expectLines(F("palindrome.js"), ["true"], {"word": "a"});
});
