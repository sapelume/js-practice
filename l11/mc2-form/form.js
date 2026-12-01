/* ── Sapelume · l11/mc2-form ─────────────────────────────
   কাজ: Mini code: website-এর অর্ডার form যাচাই
   কী করবে: Form থেকে নাম, phone আর বক্স (লেখা হয়ে) আসে। তিন guard: নাম খালি
   নয়; phone ছাঁচে মেলে; বক্স Number() করে NaN নয় আর 1–20।
   ধাপ:
     1. নাম trim।
     2. phone: /^01[3-9]\d{8}$/।
     3. বক্স: Number(boxesText), তারপর Number.isNaN(boxes) || boxes < 1 ||
     boxes > 20।
     4. Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const name = input("name", "সুমি আপা");
const phone = input("phone", "01712345678");
const boxesText = input("boxes", "3");

// ✏️ এখান থেকে তোমার code লেখো
