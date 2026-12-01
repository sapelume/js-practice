const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/mc2-text-tools] ফল: countChar(\"banana\", \"a\")", () => {
  expectCall(F("texttools.js"), "countChar", ["banana", "a"], 3, { mustNotLog: true });
});
test("[l13/mc2-text-tools] ফল: countChar(\"tiffin\", \"f\")", () => {
  expectCall(F("texttools.js"), "countChar", ["tiffin", "f"], 2, { mustNotLog: true });
});
test("[l13/mc2-text-tools] ফল: countChar(\"abc\", \"z\")", () => {
  expectCall(F("texttools.js"), "countChar", ["abc", "z"], 0, { mustNotLog: true });
});
test("[l13/mc2-text-tools] ফল: reverse(\"abc\")", () => {
  expectCall(F("texttools.js"), "reverse", ["abc"], "cba", { mustNotLog: true });
});
test("[l13/mc2-text-tools] ফল: reverse(\"tiffin\")", () => {
  expectCall(F("texttools.js"), "reverse", ["tiffin"], "niffit", { mustNotLog: true });
});
test("[l13/mc2-text-tools] ফল: reverse(\"\")", () => {
  expectCall(F("texttools.js"), "reverse", [""], "", { mustNotLog: true });
});
test("[l13/mc2-text-tools] ফল: isPalindrome(\"Level\")", () => {
  expectCall(F("texttools.js"), "isPalindrome", ["Level"], true, { mustNotLog: true });
});
test("[l13/mc2-text-tools] ফল: isPalindrome(\"tiffin\")", () => {
  expectCall(F("texttools.js"), "isPalindrome", ["tiffin"], false, { mustNotLog: true });
});
test("[l13/mc2-text-tools] ফল: isPalindrome(\"a\")", () => {
  expectCall(F("texttools.js"), "isPalindrome", ["a"], true, { mustNotLog: true });
});
