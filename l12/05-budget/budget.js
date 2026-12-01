/* ── Sapelume · l12/05-budget ────────────────────────────
   কাজ: টাকা থাকা পর্যন্ত কেনা
   কী করবে: হাতের টাকা আর এক বক্সের দাম থেকে, while দিয়ে টাকা থাকা পর্যন্ত
   কেনো। দেখাও বক্স <সংখ্যা>, বাকি টাকা <টাকা>।
   ধাপ:
     1. let left = money; আর let boxes = 0;
     2. while (left >= price) { left -= price; boxes++; }
     3. Loop-এর বাইরে দেখাও। Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const money = input("money", 120);
const price = input("price", 50);

// ✏️ এখান থেকে তোমার code লেখো
