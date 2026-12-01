const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l11/15-fix-no-exit] ভুলে থামে: boxes=0", () => {
  expectError(F("noexit.js"), "বক্স এক থেকে বিশের মধ্যে হতে হবে", {"boxes": 0});
});
test("[l11/15-fix-no-exit] ঠিক উত্তর: boxes=3", () => {
  expectLines(F("noexit.js"), ["অর্ডার নেওয়া হলো"], {"boxes": 3});
});
test("[l11/15-fix-no-exit] ভুলের পরে সফলতার লাইন আসে না", () => {
  const r = run(F("noexit.js"), { boxes: 0 });
  assert.ok(!r.out.includes("অর্ডার নেওয়া হলো"), "ভুলের পরেও \"অর্ডার নেওয়া হলো\" এসেছে; guard-এ থামো।");
});
