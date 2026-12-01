/* ── Sapelume · l12/debug-2 ──────────────────────────────
   কাজ: খরচের হিসাব আটকে যায়
   কী করবে: হাতের টাকা থেকে প্রতিদিন খরচ বাদ দিয়ে কত দিন চলবে, দেখানোর কথা।
   কিন্তু program আটকে যায়, আর ঠিক করার পরেও একদিন বেশি দেখায়।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, আটকালে Ctrl + C।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const money = input("money", 1000);
const daily = input("daily", 300);

let left = money;
let days = 0;
while (left >= 0) {
  days++;
}
console.log(`${days} দিন চলবে, বাকি ${left} টাকা`);
