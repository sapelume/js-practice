/* ── Sapelume · l12/07-fix-infinite ──────────────────────
   কাজ: কখনো থামে না!
   কী করবে: এই program চালালে terminal আটকে যায় (Ctrl + C দিয়ে থামাও)। কেন
   থামে না, খুঁজে ঠিক করো। (Test 5 সেকেন্ড পরে নিজেই থামিয়ে দেয়।)
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, আটকালে Ctrl + C।
     - condition-এর কৌটা ভেতরে কোথাও বদলাচ্ছে কি?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const money = input("money", 120);
const price = input("price", 50);

let left = money;
let boxes = 0;
while (left >= price) {
  boxes++;
}
console.log(`বক্স ${boxes}, বাকি টাকা ${left}`);
