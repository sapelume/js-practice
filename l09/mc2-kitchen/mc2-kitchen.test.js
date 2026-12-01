const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/mc2-kitchen] output মেলে", () => {
  expectLines(F("kitchen.js"), ["গ্যাস চালু", "পাতিল চুলায়", "ভাত: 4 কেজি"]);
});
test("[l09/mc2-kitchen] নোটটা comment হয়ে আছে", () => {
  assert.match(source(F("kitchen.js")), /\/\/\s*আজ ভাত বেশি লাগবে/, "নোটটা মুছবে না; // দাও।");
});
