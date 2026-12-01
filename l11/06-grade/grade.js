/* ── Sapelume · l11/06-grade ─────────────────────────────
   কাজ: রাফির পরীক্ষার grade
   কী করবে: নম্বর থেকে grade: 80 বা বেশি A+, 70 বা বেশি A, 60 বা বেশি A-, 50
   বা বেশি B, নইলে F।
   ধাপ:
     1. else if-এর সারি, উপর থেকে বড় সীমা।
     2. কিনারের value 80, 79, 70, 69, 60, 50, 49 দিয়ে দেখো।
     3. npm run test:l11 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const score = input("score", 72);

// ✏️ এখান থেকে তোমার code লেখো
