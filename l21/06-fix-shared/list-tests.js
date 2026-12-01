/* ── Sapelume · l21/06-fix-shared ────────────────────────
   কাজ: একা সবুজ, একসাথে লাল
   কী করবে: প্রতিটা test আলাদা চালালে সবুজ, কিন্তু একসাথে চালালে লাল: সবাই
   উপরের একটাই list ভাগ করে। প্রতিটা test-এর ভেতরে নিজের new TaskList()
   বানাও।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - কোন test আগের test-এর বদল দেখে ফেলছে?
     - shared data উপর থেকে সরিয়ে প্রতিটা test-এর ভেতরে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const test = require("node:test");
const assert = require("node:assert");
const { TaskList } = require("./list.js");

const list = new TaskList();

test("নতুন তালিকা খালি", () => {
  assert.strictEqual(list.count(), 0);
});

test("add-এর পরে 1টা", () => {
  list.add("বাজার");
  assert.strictEqual(list.count(), 1);
});

test("remove-এর পরে খালি", () => {
  list.add("রান্না");
  list.remove("রান্না");
  assert.strictEqual(list.count(), 0);
});
