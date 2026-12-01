const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/13-rename] output আগের মতোই", () => {
  expectLines(F("bill.js"), ["অর্ডার: 25 দাম: 120 বাকি: 600"]);
});
test("[l09/13-rename] নাম বদলানো হয়েছে", () => {
  const s = source(F("bill.js"));
  for (const n of ["orders", "pricePerBox", "dueAmount"]) assert.match(s, new RegExp("\\b" + n + "\\b"), `${n} নামটা নেই।`);
  assert.doesNotMatch(s, /\b(let|const)\s+(x|y|a)\b/, "x, y, a নাম আর থাকবে না।");
});
