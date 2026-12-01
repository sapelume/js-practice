const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/26-fix-transfer] ফল: পাঁচটা transfer পরপর; শেষে accounts | প্রতিটার ফল", () => {
  assert.strictEqual(evalIn(F("transfer.js"), "(() => { const r = []; for (const [f, t, a] of [[\"রিনা\", \"মামা\", 500], [\"রিনা\", \"মা\", 5000], [\"রিনা\", \"মা\", -5], [\"বাবা\", \"মা\", 10], [\"রিনা\", \"মা\", 300]]) { try { transfer(f, t, a); r.push(\"ঠিক\"); } catch (e) { r.push(e.message); } } return JSON.stringify(accounts) + \" | \" + r.join(\" ; \"); })()").value, "{\"রিনা\":700,\"মা\":500} | মামা নামে কোনো account নেই ; রিনা-এর ব্যালান্স কম ; টাকার পরিমাণ 0-এর বেশি হতে হবে ; বাবা নামে কোনো account নেই ; ঠিক", "`(() => { const r = []; for (const [f, t, a] of [[\"রিনা\", \"মামা\", 500], [\"রিনা\", \"মা\", 5000], [\"রিনা\", \"মা\", -5], [\"বাবা\", \"মা\", 10], [\"রিনা\", \"মা\", 300]]) { try { transfer(f, t, a); r.push(\"ঠিক\"); } catch (e) { r.push(e.message); } } return JSON.stringify(accounts) + \" | \" + r.join(\" ; \"); })()` → আশা ছিল \"{\\\"রিনা\\\":700,\\\"মা\\\":500} | মামা নামে কোনো account নেই ; রিনা-এর ব্যালান্স কম ; টাকার পরিমাণ 0-এর বেশি হতে হবে ; বাবা নামে কোনো account নেই ; ঠিক\"");
});
