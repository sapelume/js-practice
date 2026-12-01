const test = require("node:test");
const assert = require("node:assert");
const { initials } = require("./initials.js");

test("দুই শব্দ", () => {
  assert.strictEqual(initials("Rina Akter"), "RA");
});
test("তিন শব্দ, ছোট হাতের", () => {
  assert.strictEqual(initials("md delowar hossain"), "MDH");
});
test("বাড়তি space", () => {
  assert.strictEqual(initials("  Nila   Roy "), "NR");
});
test("একটা শব্দ", () => {
  assert.strictEqual(initials("Karim"), "K");
});
