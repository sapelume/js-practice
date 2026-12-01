const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/mc2-form] ঠিক উত্তর: name=\"সুমি আপা\", phone=\"01712345678\", boxes=\"3\"", () => {
  expectLines(F("form.js"), ["অর্ডার: সুমি আপা, 3 বক্স, 01712345678"], {"name": "সুমি আপা", "phone": "01712345678", "boxes": "3"});
});
test("[l11/mc2-form] ভুলে থামে: name=\" \", phone=\"01712345678\", boxes=\"3\"", () => {
  expectError(F("form.js"), "নাম দিতে হবে", {"name": " ", "phone": "01712345678", "boxes": "3"});
});
test("[l11/mc2-form] ভুলে থামে: name=\"সুমি আপা\", phone=\"0171\", boxes=\"3\"", () => {
  expectError(F("form.js"), "phone নম্বর ঠিক নয়", {"name": "সুমি আপা", "phone": "0171", "boxes": "3"});
});
test("[l11/mc2-form] ভুলে থামে: name=\"সুমি আপা\", phone=\"01712345678\", boxes=\"তিন\"", () => {
  expectError(F("form.js"), "বক্স 1 থেকে 20-এর মধ্যে সংখ্যা হতে হবে", {"name": "সুমি আপা", "phone": "01712345678", "boxes": "তিন"});
});
test("[l11/mc2-form] ভুলে থামে: name=\"সুমি আপা\", phone=\"01712345678\", boxes=\"0\"", () => {
  expectError(F("form.js"), "বক্স 1 থেকে 20-এর মধ্যে সংখ্যা হতে হবে", {"name": "সুমি আপা", "phone": "01712345678", "boxes": "0"});
});
