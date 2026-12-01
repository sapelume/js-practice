/* ── Sapelume · l14/01-days ──────────────────────────────
   কাজ: সাত দিনের বিক্রি, loop দিয়ে
   কী করবে: sales তালিকার প্রতিটা দিনের একটা লাইন: দিন 1: 12। তালিকা যত বড়ই
   হোক, একই code।
   ধাপ:
     1. for (let i = 0; i < sales.length; i++)
     2. দিন নম্বর i + 1, value sales[i]।
     3. Save করে terminal-এ (মূল js-practice folder-এ) node l14/01-days/days.js
     চালিয়ে output দেখো। তারপর npm run test:l14 চালাও। বাকি কাজের লাইন এখন ✖
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l14
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const sales = input("sales", [12, 15, 10]);

// ✏️ এখান থেকে তোমার code লেখো
