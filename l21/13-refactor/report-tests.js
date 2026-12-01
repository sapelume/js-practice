const test = require("node:test");
const assert = require("node:assert");
const { report } = require("./report.js");

test("নমুনা report হুবহু", () => {
  const orders = [{"n": "চাল", "p": 80, "q": 2}, {"n": "ডাল", "p": 120, "q": 1}, {"n": "ভাঙা", "p": 50, "q": 0}, {"n": "ফ্রি", "p": 0, "q": 3}, {"n": "তেল", "p": 190, "q": 1}];
  assert.strictEqual(report(orders), "চাল: 168 টাকা\nডাল: 126 টাকা\nতেল: 200 টাকা\nমোট: 494 টাকা");
});

test("খালি তালিকা", () => {
  assert.strictEqual(report([]), "মোট: 0 টাকা");
});
