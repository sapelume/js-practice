const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

const fs = require("node:fs");
test("[l09/21-broken-package] package.json ঠিক JSON আর দুটো script ঠিক", () => {
  let p;
  try { p = JSON.parse(fs.readFileSync(F("package.json"), "utf8")); }
  catch (e) { assert.fail("package.json এখনো ঠিক JSON নয়: " + e.message); }
  assert.strictEqual(p.scripts && p.scripts.start, "node app.js", "start হবে node app.js");
  assert.strictEqual(p.scripts && p.scripts.dev, "node --watch app.js", "dev হবে node --watch app.js");
});
