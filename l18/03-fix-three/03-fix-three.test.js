const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/03-fix-three] ঠিক উত্তর: ", () => {
  expectLines(F("heading.js"), ["TASK MANAGER", "------------", "- বাজার করা", "- রান্না", "- হিসাব মেলানো", "মোট 3টা কাজ"], {});
});
