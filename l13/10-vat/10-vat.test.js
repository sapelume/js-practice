const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/10-vat] ফল: withVat(120)", () => {
  expectCall(F("vat.js"), "withVat", [120], 126, { mustNotLog: true });
});
test("[l13/10-vat] ফল: withVat(200)", () => {
  expectCall(F("vat.js"), "withVat", [200], 210, { mustNotLog: true });
});
test("[l13/10-vat] ফল: withVat(100)", () => {
  expectCall(F("vat.js"), "withVat", [100], 105, { mustNotLog: true });
});
test("[l13/10-vat] ফল: withVat(0)", () => {
  expectCall(F("vat.js"), "withVat", [0], 0, { mustNotLog: true });
});
test("[l13/10-vat] ফল: withVat(999)", () => {
  expectCall(F("vat.js"), "withVat", [999], 1049, { mustNotLog: true });
});
