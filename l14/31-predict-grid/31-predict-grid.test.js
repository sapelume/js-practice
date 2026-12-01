const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/31-predict-grid] অনুমান আসল output-এর সাথে মেলে", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), run(F("code.js")).lines, "মেলেনি। আগে সারি, পরে কলাম; ?. থাকলে নেই এমন সারিতে undefined; শেষ loop প্রতিটা সারির দ্বিতীয় ঘর যোগ করে।");
});
