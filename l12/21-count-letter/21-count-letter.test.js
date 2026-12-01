const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l12/21-count-letter] ঠিক উত্তর: text=\"banana\", letter=\"a\"", () => {
  expectLines(F("count.js"), ["3 বার"], {"text": "banana", "letter": "a"});
});
test("[l12/21-count-letter] ঠিক উত্তর: text=\"mississippi\", letter=\"s\"", () => {
  expectLines(F("count.js"), ["4 বার"], {"text": "mississippi", "letter": "s"});
});
test("[l12/21-count-letter] ঠিক উত্তর: text=\"tiffin\", letter=\"z\"", () => {
  expectLines(F("count.js"), ["0 বার"], {"text": "tiffin", "letter": "z"});
});
test("[l12/21-count-letter] code-এর নিয়ম: loop দিয়ে গোনো।", () => {
  assert.match(source(F("count.js")), /for\s*\(/, "loop দিয়ে গোনো।");
});
