const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/project-bazaar] ফল: fromMessage(\"চাল, ডাল, , চাল\")", () => {
  assert.strictEqual(evalIn(F("bazaar.js"), "JSON.stringify(fromMessage(\"চাল, ডাল, , চাল\"))").value, "[\"চাল\",\"ডাল\"]", "`JSON.stringify(fromMessage(\"চাল, ডাল, , চাল\"))` → আশা ছিল \"[\\\"চাল\\\",\\\"ডাল\\\"]\"");
});
test("[l14/project-bazaar] ফল: addItem(a, \" ডাল \"), যেখানে a = [\"চাল\"]", () => {
  assert.strictEqual(evalIn(F("bazaar.js"), "(() => { const a = [\"চাল\"]; const r = addItem(a, \" ডাল \"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[null,[\"চাল\",\"ডাল\"]]", "`(() => { const a = [\"চাল\"]; const r = addItem(a, \" ডাল \"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[null,[\\\"চাল\\\",\\\"ডাল\\\"]]\"");
});
test("[l14/project-bazaar] ফল: addItem(a, \"চাল\"), যেখানে a = [\"চাল\"]", () => {
  assert.strictEqual(evalIn(F("bazaar.js"), "(() => { const a = [\"চাল\"]; const r = addItem(a, \"চাল\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"আগেই আছে\",[\"চাল\"]]", "`(() => { const a = [\"চাল\"]; const r = addItem(a, \"চাল\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"আগেই আছে\\\",[\\\"চাল\\\"]]\"");
});
test("[l14/project-bazaar] ফল: addItem(a, \"ক\"), যেখানে a = []", () => {
  assert.strictEqual(evalIn(F("bazaar.js"), "(() => { const a = []; const r = addItem(a, \"ক\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"নাম অন্তত 2 অক্ষরের\",[]]", "`(() => { const a = []; const r = addItem(a, \"ক\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"নাম অন্তত 2 অক্ষরের\\\",[]]\"");
});
test("[l14/project-bazaar] ফল: removeItem(a, \"চাল\"), যেখানে a = [\"চাল\", \"ডাল\"]", () => {
  assert.strictEqual(evalIn(F("bazaar.js"), "(() => { const a = [\"চাল\", \"ডাল\"]; const r = removeItem(a, \"চাল\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[null,[\"ডাল\"]]", "`(() => { const a = [\"চাল\", \"ডাল\"]; const r = removeItem(a, \"চাল\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[null,[\\\"ডাল\\\"]]\"");
});
test("[l14/project-bazaar] ফল: removeItem(a, \"তেল\"), যেখানে a = [\"চাল\"]", () => {
  assert.strictEqual(evalIn(F("bazaar.js"), "(() => { const a = [\"চাল\"]; const r = removeItem(a, \"তেল\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"তালিকায় নেই\",[\"চাল\"]]", "`(() => { const a = [\"চাল\"]; const r = removeItem(a, \"তেল\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"তালিকায় নেই\\\",[\\\"চাল\\\"]]\"");
});
test("[l14/project-bazaar] ফল: printList([\"চাল\", \"ডাল\"])", () => {
  assert.strictEqual(evalIn(F("bazaar.js"), "JSON.stringify(printList([\"চাল\", \"ডাল\"]))").value, "\"1. চাল\\n2. ডাল\"", "`JSON.stringify(printList([\"চাল\", \"ডাল\"]))` → আশা ছিল \"\\\"1. চাল\\\\n2. ডাল\\\"\"");
});
test("[l14/project-bazaar] ফল: printList([])", () => {
  assert.strictEqual(evalIn(F("bazaar.js"), "JSON.stringify(printList([]))").value, "\"বাজারের তালিকা খালি\"", "`JSON.stringify(printList([]))` → আশা ছিল \"\\\"বাজারের তালিকা খালি\\\"\"");
});
test("[l14/project-bazaar] ফল: splitInTwo([\"ক\", \"খ\", \"গ\", \"ঘ\", \"ঙ\"])", () => {
  assert.strictEqual(evalIn(F("bazaar.js"), "JSON.stringify(splitInTwo([\"ক\", \"খ\", \"গ\", \"ঘ\", \"ঙ\"]))").value, "[[\"ক\",\"খ\",\"গ\"],[\"ঘ\",\"ঙ\"]]", "`JSON.stringify(splitInTwo([\"ক\", \"খ\", \"গ\", \"ঘ\", \"ঙ\"]))` → আশা ছিল \"[[\\\"ক\\\",\\\"খ\\\",\\\"গ\\\"],[\\\"ঘ\\\",\\\"ঙ\\\"]]\"");
});
test("[l14/project-bazaar] ফল: splitInTwo([])", () => {
  assert.strictEqual(evalIn(F("bazaar.js"), "JSON.stringify(splitInTwo([]))").value, "[[],[]]", "`JSON.stringify(splitInTwo([]))` → আশা ছিল \"[[],[]]\"");
});
test("[l14/project-bazaar] ফল: (() => { const a = ['ক', 'খ']; splitInTwo(a); return a.length; })()", () => {
  assert.strictEqual(evalIn(F("bazaar.js"), "(() => { const a = ['ক', 'খ']; splitInTwo(a); return a.length; })()").value, 2, "`(() => { const a = ['ক', 'খ']; splitInTwo(a); return a.length; })()` → আশা ছিল 2");
});
test("[l14/project-bazaar] ঠিক উত্তর: ", () => {
  expectLines(F("bazaar.js"), ["1. চাল", "2. ডাল", "3. পেঁয়াজ", "4. লবণ"], {});
});
