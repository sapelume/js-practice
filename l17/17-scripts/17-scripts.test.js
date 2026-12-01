const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/17-scripts] package.json ঠিক JSON, আর দুটো script আছে", () => {
  let pkg;
  assert.doesNotThrow(() => { pkg = JSON.parse(source(F("package.json"))); }, "package.json-এ JSON-এর ভুল (comma বা quote দেখো)");
  assert.strictEqual(pkg.scripts && pkg.scripts.start, "node src/app.js", "scripts.start হবে হুবহু node src/app.js");
  assert.strictEqual(pkg.scripts && pkg.scripts.hello, "node src/app.js রিনা", "scripts.hello হবে হুবহু node src/app.js রিনা");
});
test("[l17/17-scripts] src/app.js চলে", () => {
  assert.deepStrictEqual(runArgs(F("src/app.js"), ["রিনা"]).lines, ["শুভ সকাল, রিনা!"]);
});
