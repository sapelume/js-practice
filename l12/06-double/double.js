/* ── Sapelume · l12/06-double ────────────────────────────
   কাজ: দ্বিগুণ হতে হতে
   কী করবে: start থেকে শুরু করে প্রতিবার দ্বিগুণ করো, যতক্ষণ limit-এর কম।
   শেষে দেখাও ফল: <সংখ্যা> আর ধাপ: <কয়বার দ্বিগুণ>।
   ধাপ:
     1. let value = start; আর let steps = 0;
     2. while (value < limit) { value *= 2; steps++; }
     3. Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const start = input("start", 1);
const limit = input("limit", 50);

// ✏️ এখান থেকে তোমার code লেখো
