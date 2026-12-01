/* ── Sapelume · l21/01-first-tests ───────────────────────
   কাজ: প্রথম নিজের test
   কী করবে: money.js-এর vat আর withVat-এর জন্য money-tests.js-এ অন্তত 3টা
   test লেখো। (test file-এর নাম -tests.js-এ শেষ; task-manager-এ আসল নিয়ম
   test/*.test.js।)
   ধাপ:
     1. money-tests.js খোলো। উপরের তিন লাইন (node:test, node:assert,
     require("./money.js")) আগে থেকেই বসানো আছে, ওগুলো বদলাবে না। তোমার test //
     2. test("100 টাকার ভ্যাট 5", () => { assert.strictEqual(vat(100), 5); });
     3. আরও দুটো: withVat-এর একটা, আর একটা যেখানে গোল করা লাগে (যেমন vat(30):
     হিসাব 1.5, গোল হয়ে 2)।
     4. terminal-এ (মূল js-practice folder থেকে) চালাও: node --test
     l21/01-first-tests/money-tests.js। সব ✔ সবুজ?
     5. money.js-এ ইচ্ছে করে 0.05-কে 0.5 করো, save করে আবার চালাও: লাল হয়?
     তারপর 0.05 ফিরিয়ে দিয়ে save করো, নইলে পরে সব লাল থাকবে।
     6. npm run test:l21 | grep "01-first-tests": [l21/01-first-tests]-এর চারটা
     লাইনই ✔? (বাকি কাজের ✖ এখন পাত্তা দিও না, ওগুলো পরে করবে।)
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const test = require("node:test");
const assert = require("node:assert");
const { vat, withVat } = require("./money.js");

// তোমার test এখানে

// ✏️ এখান থেকে তোমার code লেখো
