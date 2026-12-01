const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l10/18-types] ধরন মেলে", () => {
  expectLines(F("types.js"), ["number", "string", "boolean", "undefined"]);
});
test("[l10/18-types] code-এর নিয়ম: typeof দিয়ে বের করো।", () => {
  assert.match(source(F("types.js")), /typeof/, "typeof দিয়ে বের করো।");
});
