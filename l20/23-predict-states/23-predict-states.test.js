const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/23-predict-states] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["3টা repo", "এখনো কোনো public repo নেই", "আনা গেল না (HTTP 404)", "আনা গেল না (fetch failed)"], "ok হলে সংখ্যা; খালি হলে আলাদা message; 404-এ throw → catch; net বন্ধে fetch নিজেই throw → catch (message আলাদা)।");
});
