const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/24-find-step] ঠিক উত্তর: ", () => {
  expectLines(F("marks.js"), ["রহিম, করিম, সুমি", "গড়: 75"], {});
});
