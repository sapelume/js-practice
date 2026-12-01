/* ── Sapelume · l17/debug-2 ──────────────────────────────
   কাজ: Debug 2: ভাঙা import
   কী করবে: main.js চালালে error, একটা ঠিক করলে আরেকটা আসে। main.js-এ তিনটা
   ভুল: পথ, কী নেওয়া হচ্ছে, আর নামের বানান। bill.js ঠিক আছে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - প্রতিবার error-এর প্রথম লাইন পড়ো।
     - bill.js-এর শেষ লাইন দেখো: কী কী নামে বাইরে দেয়?
     - নিজের file-এর পথ।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const makeBill = require("bill");

const bill = makeBill([120, 90, 45]);
console.log(formatbill(bill));
