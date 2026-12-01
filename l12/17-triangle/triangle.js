/* ── Sapelume · l12/17-triangle ──────────────────────────
   কাজ: তারার ত্রিভুজ
   কী করবে: rows সারির ত্রিভুজ: প্রথম সারিতে 1টা *, দ্বিতীয়তে 2টা … । Nested
   loop দিয়ে (repeat shortcut নয়; সেটা Topic 7-এ দেখবে)।
   ধাপ:
     1. বাইরের loop সারি, ভেতরে প্রথমে let line = "";
     2. ভেতরের loop col <= row পর্যন্ত, line += "*"।
     3. ভেতরের loop-এর পরে console.log(line)। Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const rows = input("rows", 4);

// ✏️ এখান থেকে তোমার code লেখো
