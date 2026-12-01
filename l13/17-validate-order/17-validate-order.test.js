const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/17-validate-order] ফল: validateOrder(\"নীলা\", 3)", () => {
  expectCall(F("order.js"), "validateOrder", ["নীলা", 3], null, { mustNotLog: true });
});
test("[l13/17-validate-order] ফল: validateOrder(\"  \", 3)", () => {
  expectCall(F("order.js"), "validateOrder", ["  ", 3], "নাম লাগবে", { mustNotLog: true });
});
test("[l13/17-validate-order] ফল: validateOrder(\"নীলা\", 2.5)", () => {
  expectCall(F("order.js"), "validateOrder", ["নীলা", 2.5], "বক্সের সংখ্যা পূর্ণসংখ্যা হবে", { mustNotLog: true });
});
test("[l13/17-validate-order] ফল: validateOrder(\"নীলা\", 0)", () => {
  expectCall(F("order.js"), "validateOrder", ["নীলা", 0], "অন্তত 1টা বক্স", { mustNotLog: true });
});
test("[l13/17-validate-order] ফল: validateOrder(\"নীলা\", 51)", () => {
  expectCall(F("order.js"), "validateOrder", ["নীলা", 51], "একবারে 50 বক্সের বেশি নয়", { mustNotLog: true });
});
test("[l13/17-validate-order] ফল: validateOrder(\"নীলা\", 50)", () => {
  expectCall(F("order.js"), "validateOrder", ["নীলা", 50], null, { mustNotLog: true });
});
test("[l13/17-validate-order] ফল: validateOrder(\"\", 0)", () => {
  expectCall(F("order.js"), "validateOrder", ["", 0], "নাম লাগবে", { mustNotLog: true });
});
