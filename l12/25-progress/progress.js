/* ── Sapelume · l12/25-progress ──────────────────────────
   কাজ: Progress bar, loop দিয়ে
   কী করবে: done, total, width থেকে progress bar: ভরা ঘর #, খালি -, তারপর
   শতাংশ। যেমন [######----] 60%।
   ধাপ:
     1. শতাংশ আর ভরা ঘর Math.round দিয়ে।
     2. Loop i < width, ভেতরে ternary।
     3. Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const done = input("done", 3);
const total = input("total", 5);
const width = input("width", 10);

// ✏️ এখান থেকে তোমার code লেখো
