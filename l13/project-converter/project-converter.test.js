const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/project-converter] ফল: takaToDollar(1200)", () => {
  expectCall(F("converter.js"), "takaToDollar", [1200], 10, { mustNotLog: true });
});
test("[l13/project-converter] ফল: takaToDollar(100)", () => {
  expectCall(F("converter.js"), "takaToDollar", [100], 0.83, { mustNotLog: true });
});
test("[l13/project-converter] ফল: takaToDollar(1000, 125)", () => {
  expectCall(F("converter.js"), "takaToDollar", [1000, 125], 8, { mustNotLog: true });
});
test("[l13/project-converter] ফল: dollarToTaka(10)", () => {
  expectCall(F("converter.js"), "dollarToTaka", [10], 1200, { mustNotLog: true });
});
test("[l13/project-converter] ফল: dollarToTaka(2.5, 118)", () => {
  expectCall(F("converter.js"), "dollarToTaka", [2.5, 118], 295, { mustNotLog: true });
});
test("[l13/project-converter] ফল: cToF(0)", () => {
  expectCall(F("converter.js"), "cToF", [0], 32, { mustNotLog: true });
});
test("[l13/project-converter] ফল: cToF(100)", () => {
  expectCall(F("converter.js"), "cToF", [100], 212, { mustNotLog: true });
});
test("[l13/project-converter] ফল: cToF(37)", () => {
  expectCall(F("converter.js"), "cToF", [37], 98.6, { mustNotLog: true });
});
test("[l13/project-converter] ফল: cToF(-40)", () => {
  expectCall(F("converter.js"), "cToF", [-40], -40, { mustNotLog: true });
});
test("[l13/project-converter] ফল: fToC(212)", () => {
  expectCall(F("converter.js"), "fToC", [212], 100, { mustNotLog: true });
});
test("[l13/project-converter] ফল: fToC(98.6)", () => {
  expectCall(F("converter.js"), "fToC", [98.6], 37, { mustNotLog: true });
});
test("[l13/project-converter] ফল: kgToPound(1)", () => {
  expectCall(F("converter.js"), "kgToPound", [1], 2.2, { mustNotLog: true });
});
test("[l13/project-converter] ফল: kgToPound(5)", () => {
  expectCall(F("converter.js"), "kgToPound", [5], 11.02, { mustNotLog: true });
});
test("[l13/project-converter] ফল: kgToPound(0.5)", () => {
  expectCall(F("converter.js"), "kgToPound", [0.5], 1.1, { mustNotLog: true });
});
test("[l13/project-converter] ফল: convert(1200, \"taka\", \"dollar\")", () => {
  expectCall(F("converter.js"), "convert", [1200, "taka", "dollar"], 10, { mustNotLog: true });
});
test("[l13/project-converter] ফল: convert(37, \"c\", \"f\")", () => {
  expectCall(F("converter.js"), "convert", [37, "c", "f"], 98.6, { mustNotLog: true });
});
test("[l13/project-converter] ফল: convert(2, \"kg\", \"pound\")", () => {
  expectCall(F("converter.js"), "convert", [2, "kg", "pound"], 4.41, { mustNotLog: true });
});
test("[l13/project-converter] ফল: convert(5, \"kg\", \"ton\")", () => {
  expectCall(F("converter.js"), "convert", [5, "kg", "ton"], null, { mustNotLog: true });
});
test("[l13/project-converter] ঠিক উত্তর: value=3", () => {
  expectLines(F("converter.js"), ["1 কেজি = 2.2 পাউন্ড", "2 কেজি = 4.41 পাউন্ড", "3 কেজি = 6.61 পাউন্ড"], {"value": 3});
});
test("[l13/project-converter] ঠিক উত্তর: value=1", () => {
  expectLines(F("converter.js"), ["1 কেজি = 2.2 পাউন্ড"], {"value": 1});
});
