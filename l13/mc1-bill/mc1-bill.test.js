const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/mc1-bill] ফল: billLine(\"ভাত-মুরগি\", 2, 12000)", () => {
  expectCall(F("bill.js"), "billLine", ["ভাত-মুরগি", 2, 12000], "ভাত-মুরগি × 2 = 240.00 টাকা", { mustNotLog: true });
});
test("[l13/mc1-bill] ফল: billLine(\"চা\", 1, 1550)", () => {
  expectCall(F("bill.js"), "billLine", ["চা", 1, 1550], "চা × 1 = 15.50 টাকা", { mustNotLog: true });
});
test("[l13/mc1-bill] ফল: lineTotal(3, 4050)", () => {
  expectCall(F("bill.js"), "lineTotal", [3, 4050], 12150, { mustNotLog: true });
});
test("[l13/mc1-bill] ঠিক উত্তর: ", () => {
  expectLines(F("bill.js"), ["ভাত-মুরগি × 2 = 240.00 টাকা", "খিচুড়ি × 1 = 100.00 টাকা", "পায়েস × 3 = 121.50 টাকা", "মোট: 461.50 টাকা"], {});
});
