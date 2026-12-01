const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/30-email] ঠিক উত্তর: email=\"rina@gmail.com\"", () => {
  expectLines(F("email.js"), ["email ঠিক আছে"], {"email": "rina@gmail.com"});
});
test("[l11/30-email] ঠিক উত্তর: email=\"  rina@gmail.com \"", () => {
  expectLines(F("email.js"), ["email ঠিক আছে"], {"email": "  rina@gmail.com "});
});
test("[l11/30-email] ভুলে থামে: email=\"rina@gmail\"", () => {
  expectError(F("email.js"), "email-এর আকার ঠিক নয়", {"email": "rina@gmail"});
});
test("[l11/30-email] ভুলে থামে: email=\"rina gmail.com\"", () => {
  expectError(F("email.js"), "email-এর আকার ঠিক নয়", {"email": "rina gmail.com"});
});
