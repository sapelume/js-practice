const test = require("node:test");
const assert = require("node:assert");
const { isPass, label } = require("./pass.js");

test("ক: 50 পাস", () => {
  assert.strictEqual(isPass(50), true);
});
test("খ: 33 পাস", () => {
  assert.strictEqual(isPass(33), true);
});
test("গ: 32 ফেল", () => {
  assert.strictEqual(label(32), "fail");
});
test("ঘ: 90-এর label", () => {
  assert.strictEqual(label(90), "পাস");
});
test("ঙ: নম্বর লেখায়", () => {
  assert.strictEqual(isPass("40"), true);
});
