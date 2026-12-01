const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/02-read-trace] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["TypeError", "cart.js", "4", "priceOf", "code.js", "চিনি"], "উপরের at লাইনে error ঘটেছে (priceOf, cart.js:4); নিচের লাইনগুলো বলে কে ডেকেছিল। আসল কারণ: prices[\"চিনি\"] নেই, তাই undefined.toFixed।");
});
