/* ── Sapelume · l11/29-phone ─────────────────────────────
   কাজ: বাংলাদেশের mobile নম্বর যাচাই
   কী করবে: নম্বর /^01[3-9]\d{8}$/ ছাঁচে মিললে নম্বর ঠিক আছে; না মিললে guard:
   phone নম্বর 01 দিয়ে শুরু, 11 অঙ্কের হতে হবে।
   ধাপ:
     1. const bdPhone = /^01[3-9]\d{8}$/;
     2. if (!bdPhone.test(phone)) { console.error(…); process.exit(1); }
     3. npm run test:l11 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const phone = input("phone", "01712345678");

// ✏️ এখান থেকে তোমার code লেখো
