const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/mc1-contacts] ফল: new ContactBook().add(\"মা\", \"01711000000\").find(\"মা\")", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "(() => { try { const v = new ContactBook().add(\"মা\", \"01711000000\").find(\"মা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: \"01711000000\"", "`(() => { try { const v = new ContactBook().add(\"মা\", \"01711000000\").find(\"মা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: \\\"01711000000\\\"\"");
});
test("[l18/mc1-contacts] ফল: new ContactBook().add(\"\", \"01711000000\")", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "(() => { try { const v = new ContactBook().add(\"\", \"01711000000\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: নাম খালি রাখা যাবে না", "`(() => { try { const v = new ContactBook().add(\"\", \"01711000000\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: নাম খালি রাখা যাবে না\"");
});
test("[l18/mc1-contacts] ফল: new ContactBook().add(\"বাবা\", \"1711000000\")", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "(() => { try { const v = new ContactBook().add(\"বাবা\", \"1711000000\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: phone হতে হবে 01 দিয়ে শুরু 11 অঙ্ক, পেলাম 1711000000", "`(() => { try { const v = new ContactBook().add(\"বাবা\", \"1711000000\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: phone হতে হবে 01 দিয়ে শুরু 11 অঙ্ক, পেলাম 1711000000\"");
});
test("[l18/mc1-contacts] ফল: new ContactBook().add(\"মা\", \"01711000000\").add(\"মা\", \"01811000000\")", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "(() => { try { const v = new ContactBook().add(\"মা\", \"01711000000\").add(\"মা\", \"01811000000\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: মা আগে থেকেই আছে", "`(() => { try { const v = new ContactBook().add(\"মা\", \"01711000000\").add(\"মা\", \"01811000000\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: মা আগে থেকেই আছে\"");
});
test("[l18/mc1-contacts] ফল: new ContactBook().find(\"মামা\")", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "(() => { try { const v = new ContactBook().find(\"মামা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "NotFoundError: মামা নামে কেউ নেই", "`(() => { try { const v = new ContactBook().find(\"মামা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"NotFoundError: মামা নামে কেউ নেই\"");
});
test("[l18/mc1-contacts] ফল: (() => { const b = new ContactBook().add(\"ক\", \"01700000001\").add(\"খ\", ", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "(() => { try { const v = (() => { const b = new ContactBook().add(\"ক\", \"01700000001\").add(\"খ\", \"01700000002\"); b.remove(\"ক\"); return b.count(); })(); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: 1", "`(() => { try { const v = (() => { const b = new ContactBook().add(\"ক\", \"01700000001\").add(\"খ\", \"01700000002\"); b.remove(\"ক\"); return b.count(); })(); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: 1\"");
});
test("[l18/mc1-contacts] ফল: new ContactBook().remove(\"কেউ\")", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "(() => { try { const v = new ContactBook().remove(\"কেউ\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "NotFoundError: কেউ নামে কেউ নেই", "`(() => { try { const v = new ContactBook().remove(\"কেউ\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"NotFoundError: কেউ নামে কেউ নেই\"");
});
test("[l18/mc1-contacts] ফল: NotFoundError আর ValidationError আলাদা চিহ্ন", () => {
  assert.strictEqual(evalIn(F("contacts.js"), "(() => { try { new ContactBook().find(\"x\"); } catch (e) { return e instanceof NotFoundError && !(e instanceof ValidationError); } })()").value, true, "`(() => { try { new ContactBook().find(\"x\"); } catch (e) { return e instanceof NotFoundError && !(e instanceof ValidationError); } })()` → আশা ছিল true");
});
