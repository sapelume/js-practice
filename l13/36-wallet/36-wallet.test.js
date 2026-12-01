const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/36-wallet] ফল: 500 থেকে 200, 400, 300", () => {
  assert.strictEqual(evalIn(F("wallet.js"), "(() => { const spend = makeWallet(500); return [spend(200), spend(400), spend(300)].join(\",\"); })()").value, "300,টাকা নেই,0", "`(() => { const spend = makeWallet(500); return [spend(200), spend(400), spend(300)].join(\",\"); })()` → আশা ছিল \"300,টাকা নেই,0\"");
});
test("[l13/36-wallet] ফল: দুটো মানিব্যাগ আলাদা", () => {
  assert.strictEqual(evalIn(F("wallet.js"), "(() => { const a = makeWallet(100); const b = makeWallet(100); a(80); return [a(30), b(30)].join(\",\"); })()").value, "টাকা নেই,70", "`(() => { const a = makeWallet(100); const b = makeWallet(100); a(80); return [a(30), b(30)].join(\",\"); })()` → আশা ছিল \"টাকা নেই,70\"");
});
