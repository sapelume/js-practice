const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/29-phone] ঠিক উত্তর: phone=\"01712345678\"", () => {
  expectLines(F("phone.js"), ["নম্বর ঠিক আছে"], {"phone": "01712345678"});
});
test("[l11/29-phone] ঠিক উত্তর: phone=\"01512345678\"", () => {
  expectLines(F("phone.js"), ["নম্বর ঠিক আছে"], {"phone": "01512345678"});
});
test("[l11/29-phone] ভুলে থামে: phone=\"0171234567\"", () => {
  expectError(F("phone.js"), "phone নম্বর 01 দিয়ে শুরু", {"phone": "0171234567"});
});
test("[l11/29-phone] ভুলে থামে: phone=\"01212345678\"", () => {
  expectError(F("phone.js"), "phone নম্বর 01 দিয়ে শুরু", {"phone": "01212345678"});
});
test("[l11/29-phone] ভুলে থামে: phone=\"017-12345678\"", () => {
  expectError(F("phone.js"), "phone নম্বর 01 দিয়ে শুরু", {"phone": "017-12345678"});
});
