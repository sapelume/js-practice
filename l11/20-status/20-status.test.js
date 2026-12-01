const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/20-status] ঠিক উত্তর: status=\"new\"", () => {
  expectLines(F("status.js"), ["অর্ডার পেয়েছি"], {"status": "new"});
});
test("[l11/20-status] ঠিক উত্তর: status=\"cooking\"", () => {
  expectLines(F("status.js"), ["রান্না চলছে, আর একটু অপেক্ষা করুন"], {"status": "cooking"});
});
test("[l11/20-status] ঠিক উত্তর: status=\"ready\"", () => {
  expectLines(F("status.js"), ["খাবার তৈরি, এখনই পাঠাচ্ছি"], {"status": "ready"});
});
test("[l11/20-status] ঠিক উত্তর: status=\"delivered\"", () => {
  expectLines(F("status.js"), ["পৌঁছে গেছে, ধন্যবাদ!"], {"status": "delivered"});
});
test("[l11/20-status] ভুলে থামে: status=\"lost\"", () => {
  expectError(F("status.js"), "অজানা status", {"status": "lost"});
});
