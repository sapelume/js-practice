/* ── Sapelume · l21/debug-1 ──────────────────────────────
   কাজ: Debug 1: সবসময় সবুজ test
   কী করবে: util-tests.js সবসময় সবুজ, এমনকি code ভাঙা হলেও।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - assert.rejects-এর সামনে কী লাগে? test function-টা কি async?
     - খালি তালিকায় forEach-এর ভেতরের assert কতবার চলে?
     - assert.deepStrictEqual(evens(x), evens(x)) কী প্রমাণ করে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const test = require("node:test");
const assert = require("node:assert");
const { fetchTitle, evens } = require("./util.js");

test("ভুল id-তে TypeError", () => {
  assert.rejects(fetchTitle("x"), TypeError);
});

test("শুধু জোড় সংখ্যা", () => {
  evens([]).forEach((n) => assert.strictEqual(n % 2, 0));
});

test("evens-এর ফল", () => {
  const x = [1, 2, 3, 4];
  assert.deepStrictEqual(evens(x), evens(x));
});
