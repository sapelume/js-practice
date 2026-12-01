const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/13-wallet] ফল: শুরু 0, add(500)", () => {
  assert.strictEqual(evalIn(F("wallet.js"), "(() => { wallet.balance = 0; return wallet.add(500); })()").value, 500, "`(() => { wallet.balance = 0; return wallet.add(500); })()` → আশা ছিল 500");
});
test("[l15/13-wallet] ফল: add(500), তারপর spend(200)", () => {
  assert.strictEqual(evalIn(F("wallet.js"), "(() => { wallet.balance = 0; wallet.add(500); return wallet.spend(200); })()").value, 300, "`(() => { wallet.balance = 0; wallet.add(500); return wallet.spend(200); })()` → আশা ছিল 300");
});
test("[l15/13-wallet] ফল: add(100), তারপর spend(300) আর balance", () => {
  assert.strictEqual(evalIn(F("wallet.js"), "(() => { wallet.balance = 0; wallet.add(100); return JSON.stringify([wallet.spend(300), wallet.balance]); })()").value, "[\"টাকা নেই\",100]", "`(() => { wallet.balance = 0; wallet.add(100); return JSON.stringify([wallet.spend(300), wallet.balance]); })()` → আশা ছিল \"[\\\"টাকা নেই\\\",100]\"");
});
test("[l15/13-wallet] code-এর নিয়ম: method-এর ভেতরে this.balance লেখো।", () => {
  assert.match(source(F("wallet.js")), /this\.balance/, "method-এর ভেতরে this.balance লেখো।");
});
