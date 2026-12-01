/* ── Sapelume · l12/10-lottery ───────────────────────────
   কাজ: লটারির বক্স খোঁজা
   কী করবে: 1 থেকে limit-এর মধ্যে প্রথম যে নম্বর divisor দিয়ে পুরো ভাগ যায়:
   লটারির বক্স <নম্বর>, তারপর থামো। কেউ না থাকলে কেউ নেই।
   ধাপ:
     1. let found = false;
     2. পেলে দেখাও, found = true;, break;
     3. Loop-এর পরে, if (!found) হলে কেউ নেই।
     4. Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const limit = input("limit", 30);
const divisor = input("divisor", 7);

// ✏️ এখান থেকে তোমার code লেখো
