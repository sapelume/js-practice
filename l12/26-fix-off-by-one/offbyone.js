/* ── Sapelume · l12/26-fix-off-by-one ────────────────────
   কাজ: 25টা দরকার, এল 24টা
   কী করবে: রিনার লেবেলের program একটা লেবেল কম দেয়। চার কৌশলের কোনটা দিয়ে
   ধরবে? ধরো, ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - n 3 দিয়ে চালাও (ছোট করে)।
     - শেষ লেবেলটা আসছে কি?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const n = input("n", 25);

for (let i = 1; i < n; i++) {
  console.log(`অর্ডার ${i}`);
}
