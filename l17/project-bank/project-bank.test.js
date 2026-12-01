const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/project-bank] ফল: Account: deposit(500), withdraw(200), withdraw(1000), deposit(-5), dep", () => {
  assert.strictEqual(evalIn(F("bank.js"), "(() => { const a = new Account(\"রিনা\"); return [a.deposit(500), a.withdraw(200), a.withdraw(1000), a.deposit(-5), a.deposit(\"100\"), a.balance()].join(\",\"); })()").value, "true,true,false,false,false,300", "`(() => { const a = new Account(\"রিনা\"); return [a.deposit(500), a.withdraw(200), a.withdraw(1000), a.deposit(-5), a.deposit(\"100\"), a.balance()].join(\",\"); })()` → আশা ছিল \"true,true,false,false,false,300\"");
});
test("[l17/project-bank] ফল: history() কপি দেয়: বাইরে push করলেও আসলটা বদলায় না", () => {
  assert.strictEqual(evalIn(F("bank.js"), "JSON.stringify((() => { const a = new Account(\"রিনা\"); a.deposit(300); a.withdraw(100); const h = a.history(); h.push({ type: \"জমা\", amount: 9999 }); return a.history(); })())").value, "[{\"type\":\"জমা\",\"amount\":300},{\"type\":\"তোলা\",\"amount\":100}]", "`JSON.stringify((() => { const a = new Account(\"রিনা\"); a.deposit(300); a.withdraw(100); const h = a.history(); h.push({ type: \"জমা\", amount: 9999 }); return a.history(); })())` → আশা ছিল \"[{\\\"type\\\":\\\"জমা\\\",\\\"amount\\\":300},{\\\"type\\\":\\\"তোলা\\\",\\\"amount\\\":100}]\"");
});
test("[l17/project-bank] ফল: Savings 5%: deposit(20000), withdraw(12000), withdraw(8000), addIntere", () => {
  assert.strictEqual(evalIn(F("bank.js"), "(() => { const s = new Savings(\"করিম\", 5); s.deposit(20000); return [s.withdraw(12000), s.withdraw(8000), s.addInterest(), s.balance()].join(\",\"); })()").value, "false,true,600,12600", "`(() => { const s = new Savings(\"করিম\", 5); s.deposit(20000); return [s.withdraw(12000), s.withdraw(8000), s.addInterest(), s.balance()].join(\",\"); })()` → আশা ছিল \"false,true,600,12600\"");
});
test("[l17/project-bank] ফল: সুদের লেনদেনের ধরন", () => {
  assert.strictEqual(evalIn(F("bank.js"), "JSON.stringify((() => { const s = new Savings(\"নীলা\", 10); s.deposit(1000); s.addInterest(); return s.history().map((h) => h.type); })())").value, "[\"জমা\",\"সুদ\"]", "`JSON.stringify((() => { const s = new Savings(\"নীলা\", 10); s.deposit(1000); s.addInterest(); return s.history().map((h) => h.type); })())` → আশা ছিল \"[\\\"জমা\\\",\\\"সুদ\\\"]\"");
});
test("[l17/project-bank] ফল: বাইরে থেকে দেখা ঘর (owner ছাড়া কিছু নয়)", () => {
  assert.strictEqual(evalIn(F("bank.js"), "Object.keys(new Account(\"x\")).join(\",\")").value, "owner", "`Object.keys(new Account(\"x\")).join(\",\")` → আশা ছিল \"owner\"");
});
test("[l17/project-bank] ফল: new Savings(\"x\", 1) instanceof Account", () => {
  assert.strictEqual(evalIn(F("bank.js"), "new Savings(\"x\", 1) instanceof Account").value, true, "`new Savings(\"x\", 1) instanceof Account` → আশা ছিল true");
});
test("[l17/project-bank] code-এর নিয়ম: ব্যালান্স private #balance-এ।", () => {
  assert.match(source(F("bank.js")), /#balance/, "ব্যালান্স private #balance-এ।");
});
test("[l17/project-bank] code-এর নিয়ম: Savings Account থেকে extends।", () => {
  assert.match(source(F("bank.js")), /extends\s+Account/, "Savings Account থেকে extends।");
});
test("[l17/project-bank] code-এর নিয়ম: Savings-এর withdraw-এ super.withdraw ব্য", () => {
  assert.match(source(F("bank.js")), /super\.withdraw/, "Savings-এর withdraw-এ super.withdraw ব্যবহার করো।");
});
