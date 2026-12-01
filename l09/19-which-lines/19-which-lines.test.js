const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/19-which-lines] অনুমান মেলে", () => {
  const r = run(F("code.js"));
  const type = (r.err.match(/^(\w+Error)/m) || [])[1];
  assert.deepStrictEqual(answers(F("predict.txt")), [...r.lines, type], "মেলেনি। চলার সময়ের error-এর আগের লাইনগুলো চলে যায়।");
});
