const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/10-fix-green] ফল: initials(\"Rina Akter\")", () => {
  expectCall(F("initials.js"), "initials", ["Rina Akter"], "RA");
});
test("[l21/10-fix-green] ফল: initials(\"md delowar hossain\")", () => {
  expectCall(F("initials.js"), "initials", ["md delowar hossain"], "MDH");
});
test("[l21/10-fix-green] ফল: initials(\"  Nila   Roy \")", () => {
  expectCall(F("initials.js"), "initials", ["  Nila   Roy "], "NR");
});
test("[l21/10-fix-green] ফল: initials(\"Karim\")", () => {
  expectCall(F("initials.js"), "initials", ["Karim"], "K");
});
test("[l21/10-fix-green] ফল: initials(\"a b c d\")", () => {
  expectCall(F("initials.js"), "initials", ["a b c d"], "ABCD");
});
