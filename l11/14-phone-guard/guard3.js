/* ── Sapelume · l11/14-phone-guard ───────────────────────
   কাজ: তৃতীয় দারোয়ান: phone
   কী করবে: 13-guard-এর মতোই, সাথে আরেকটা: phone খালি (trim-এর পরে) হলে phone
   নম্বর দিতে হবে।
   ধাপ:
     1. আগের দুই guard লেখো।
     2. তৃতীয় guard: phone.trim() === ""।
     3. npm run test:l11 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const name = input("name", "সুমি আপা");
const boxes = input("boxes", 2);
const phone = input("phone", "01712345678");

// ✏️ এখান থেকে তোমার code লেখো
