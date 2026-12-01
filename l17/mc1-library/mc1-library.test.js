const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/mc1-library] ফল: দুটো বই; borrow(\"দেয়াল\") দুবার, borrow(\"নেই\"), তারপর availableTitles(", () => {
  assert.strictEqual(evalIn(F("library.js"), "(() => { const l = new Library().add(new Book(\"পথের পাঁচালী\", \"বিভূতিভূষণ\")).add(new Book(\"দেয়াল\", \"হুমায়ূন আহমেদ\")); return [l.borrow(\"দেয়াল\"), l.borrow(\"দেয়াল\"), l.borrow(\"নেই\"), l.availableTitles().join(\"|\")].join(\",\"); })()").value, "true,false,false,পথের পাঁচালী", "`(() => { const l = new Library().add(new Book(\"পথের পাঁচালী\", \"বিভূতিভূষণ\")).add(new Book(\"দেয়াল\", \"হুমায়ূন আহমেদ\")); return [l.borrow(\"দেয়াল\"), l.borrow(\"দেয়াল\"), l.borrow(\"নেই\"), l.availableTitles().join(\"|\")].join(\",\"); })()` → আশা ছিল \"true,false,false,পথের পাঁচালী\"");
});
test("[l17/mc1-library] ফল: borrow তারপর giveBack", () => {
  assert.strictEqual(evalIn(F("library.js"), "(() => { const l = new Library().add(new Book(\"ক\", \"x\")); l.borrow(\"ক\"); l.giveBack(\"ক\"); return l.availableTitles().join(\"|\"); })()").value, "ক", "`(() => { const l = new Library().add(new Book(\"ক\", \"x\")); l.borrow(\"ক\"); l.giveBack(\"ক\"); return l.availableTitles().join(\"|\"); })()` → আশা ছিল \"ক\"");
});
test("[l17/mc1-library] ফল: private ঘর বাইরে দেখা যায় না", () => {
  assert.strictEqual(evalIn(F("library.js"), "Object.keys(new Library()).length").value, 0, "`Object.keys(new Library()).length` → আশা ছিল 0");
});
