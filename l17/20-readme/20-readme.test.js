const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/20-readme] README-তে শিরোনাম আর দরকারি অংশ", () => {
  const s = source(F("README.md"));
  assert.match(s, /^# \S/m, "একটা # শিরোনাম লাগবে");
  assert.match(s, /^## চালানোর নিয়ম/m, "## চালানোর নিয়ম অংশ লাগবে");
  assert.match(s, /npm install/, "চালানোর নিয়মে npm install লেখো");
  assert.match(s, /npm start/, "চালানোর নিয়মে npm start লেখো");
  assert.match(s, /^## Folder/m, "## Folder অংশ লাগবে");
  assert.match(s, /src\//, "src/ কী রাখে লেখো");
  assert.match(s, /test\//, "test/ কী রাখে লেখো");
});
