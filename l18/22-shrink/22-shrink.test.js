const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/22-shrink] ফল: wordCount(\"এক\")", () => {
  expectCall(F("words.js"), "wordCount", ["এক"], 1);
});
test("[l18/22-shrink] ফল: wordCount(\"দুই  শব্দ\")", () => {
  expectCall(F("words.js"), "wordCount", ["দুই  শব্দ"], 2);
});
test("[l18/22-shrink] ফল: wordCount(\"   \")", () => {
  expectCall(F("words.js"), "wordCount", ["   "], 0);
});
test("[l18/22-shrink] ফল: wordCount(\"ক খ গ ঘ\")", () => {
  expectCall(F("words.js"), "wordCount", ["ক খ গ ঘ"], 4);
});
test("[l18/22-shrink] ফল: wordCount(\"নতুন\\nলাইন\")", () => {
  expectCall(F("words.js"), "wordCount", ["নতুন\nলাইন"], 2);
});
test("[l18/22-shrink] ঠিক উত্তর: ", () => {
  expectLines(F("words.js"), ["3", "3", "2", "0"], {});
});
