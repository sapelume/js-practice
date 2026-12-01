/* ── Sapelume · l11/21-bag-ternary ───────────────────────
   কাজ: এক লাইনে ব্যাগ: ternary
   কী করবে: 2-এর বেশি বক্স হলে বড় ব্যাগ, নইলে ছোট ব্যাগ। if নয়, ternary
   দিয়ে এক লাইনে।
   ধাপ:
     1. const bag = boxes > 2 ? "বড় ব্যাগ" : "ছোট ব্যাগ";
     2. console.log(bag);
     3. npm run test:l11 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const boxes = input("boxes", 3);

// ✏️ এখান থেকে তোমার code লেখো
