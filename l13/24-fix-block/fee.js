/* ── Sapelume · l13/24-fix-block ─────────────────────────
   কাজ: Block-এর বাইরে কৌটা নেই
   কী করবে: fee কৌটা if/else-এর ভেতরে জন্ম, বাইরে ব্যবহার করতেই
   ReferenceError। ঠিক করো (fee ঠিক জায়গায় বানাও)। km = 5 হলে দেখাবে চার্জ
   50 টাকা।
   ধাপ:
     1. চালাও, error পড়ো।
     2. let fee; কোথায় থাকা উচিত?
     3. Test।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const km = input("km", 5);

if (km <= 3) {
  let fee = 30;
} else {
  let fee = 30 + (km - 3) * 10;
}
console.log(`চার্জ ${fee} টাকা`);
