const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/16-free-delivery] output মেলে", () => {
  expectLines(F("delivery.js"), ["করিম ভাই: true", "সুমি আপা: true", "রাফি: false"]);
});
test("[l10/16-free-delivery] code-এর নিয়ম: && আর || দুটোই লাগবে।", () => {
  assert.match(source(F("delivery.js")), /\|\|[\s\S]*&&|&&[\s\S]*\|\|/, "&& আর || দুটোই লাগবে।");
});
