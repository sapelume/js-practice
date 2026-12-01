const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/07-which-edge] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["খালি", "সীমানা", "লেখা", "ঋণাত্মক", "শূন্য", "বড়"], "প্রতিটা পোকা নির্দিষ্ট কিনারায় লুকায়: খালি, সীমানা (80), ভুল type (লেখা), ঋণাত্মক, শূন্য, খুব বড়।");
});
