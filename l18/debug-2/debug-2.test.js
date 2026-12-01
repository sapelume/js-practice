const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/debug-2] ঠিক উত্তর: ", () => {
  expectLines(F("kinds.js"), ["ভুল input: নাম খালি", "খুঁজে পাইনি: id 7, এমন task নেই", "অজানা সমস্যা", "NotFoundError: id 3, এমন task নেই"], {});
});
