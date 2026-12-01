const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/15-valid-names] ঠিক নামগুলো চিনেছ", () => {
  assert.deepStrictEqual(answers(F("predict.txt")), ["1,3,4"], "মেলেনি। শুরুতে সংখ্যা চলে না; JavaScript-এর নিজের শব্দ চলে না; _ আর $ চলে।");
});
