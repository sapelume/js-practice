const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/26-ci] code-এর নিয়ম: `on:`-এর নিচে push।", () => {
  assert.match(source(F("ci.yml")), /^on:\s*$[\s\S]*^\s+push:/m, "`on:`-এর নিচে push।");
});
test("[l21/26-ci] code-এর নিয়ম: push-এ branches: [main]।", () => {
  assert.match(source(F("ci.yml")), /branches:\s*\[\s*main\s*\]/, "push-এ branches: [main]।");
});
test("[l21/26-ci] code-এর নিয়ম: pull_request-এও চলবে।", () => {
  assert.match(source(F("ci.yml")), /^\s+pull_request:/m, "pull_request-এও চলবে।");
});
test("[l21/26-ci] code-এর নিয়ম: runs-on: ubuntu-latest।", () => {
  assert.match(source(F("ci.yml")), /runs-on:\s*ubuntu-latest/, "runs-on: ubuntu-latest।");
});
test("[l21/26-ci] code-এর নিয়ম: actions/checkout@v4।", () => {
  assert.match(source(F("ci.yml")), /uses:\s*actions\/checkout@v4/, "actions/checkout@v4।");
});
test("[l21/26-ci] code-এর নিয়ম: actions/setup-node@v4।", () => {
  assert.match(source(F("ci.yml")), /uses:\s*actions\/setup-node@v4/, "actions/setup-node@v4।");
});
test("[l21/26-ci] code-এর নিয়ম: node-version: 22।", () => {
  assert.match(source(F("ci.yml")), /node-version:\s*["\']?22/, "node-version: 22।");
});
test("[l21/26-ci] code-এর নিয়ম: `npm ci`।", () => {
  assert.match(source(F("ci.yml")), /run:\s*npm ci\b/, "`npm ci`।");
});
test("[l21/26-ci] code-এর নিয়ম: `npm run lint`।", () => {
  assert.match(source(F("ci.yml")), /run:\s*npm run lint\b/, "`npm run lint`।");
});
test("[l21/26-ci] code-এর নিয়ম: `npm test`।", () => {
  assert.match(source(F("ci.yml")), /run:\s*npm test\b/, "`npm test`।");
});
test("[l21/26-ci] code-এর নিয়ম: YAML-এ tab নয়, space।", () => {
  assert.doesNotMatch(source(F("ci.yml")), /\t/, "YAML-এ tab নয়, space।");
});
test("[l21/26-ci] code-এর নিয়ম: ধাপের ক্রম (ci → lint → test)", () => {
  const s = source(F("ci.yml"));
  const a = s.indexOf("npm ci"), b = s.indexOf("npm run lint"), c = s.indexOf("npm test");
  assert.ok(a > -1 && a < b && b < c, "আগে npm ci, তারপর lint, তারপর test।");
});
