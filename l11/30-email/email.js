/* ── Sapelume · l11/30-email ─────────────────────────────
   কাজ: Email-এর সাধারণ আকার
   কী করবে: Guide-এর সাধারণ email ছাঁচ দিয়ে: মিললে email ঠিক আছে, না মিললে
   email-এর আকার ঠিক নয় (guard)। আগে trim()।
   ধাপ:
     1. const simpleEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
     2. trim করে test।
     3. npm run test:l11 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const email = input("email", "rina@gmail.com");

// ✏️ এখান থেকে তোমার code লেখো
