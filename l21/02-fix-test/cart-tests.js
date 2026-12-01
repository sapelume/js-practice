/* ── Sapelume · l21/02-fix-test ──────────────────────────
   কাজ: Test-এরই ভুল
   কী করবে: cart-tests.js-এ তিনটা test, কিন্তু ঠিক code-এও লাল, আর একটা test
   কিছুই পাহারা দেয় না। test ঠিক করো (code নয়!): ঠিক code-এ সবুজ, ভাঙা
   code-এ লাল।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - প্রথম test: expected value কত হওয়া উচিত, নিজে হাতে হিসাব করে দেখো।
     - array মেলাতে strictEqual না deepStrictEqual?
     - assert.ok(total) কী দেখে? একটা আসল test বানাও: খালি cart-এ মোট 0।
     - npm run test:l21 (মূল js-practice folder থেকে)।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const test = require("node:test");
const assert = require("node:assert");
const { total, names } = require("./cart.js");

const cart = [
  { name: "চাল", price: 80, qty: 2 },
  { name: "ডাল", price: 120, qty: 1 },
];

test("মোট দাম", () => {
  assert.strictEqual(total(cart), 200);
});

test("নামের তালিকা", () => {
  assert.strictEqual(names(cart), ["চাল", "ডাল"]);
});

test("খালি cart", () => {
  assert.ok(total);
});
