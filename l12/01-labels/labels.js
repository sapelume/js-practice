/* ── Sapelume · l12/01-labels ────────────────────────────
   কাজ: n টা অর্ডারের লেবেল
   কী করবে: n টা লেবেল দেখাও: অর্ডার 1, অর্ডার 2 … অর্ডার n।
   ধাপ:
     1. for (let i = 1; i <= n; i++) { … }
     2. ভেতরে template literal দিয়ে লেবেল।
     3. node l12/01-labels/labels.js দিয়ে চালাও। input("n", 3)-এর 3 বদলে 5
     দিয়েও দেখো। তারপর npm run test:l12।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const n = input("n", 3);

// ✏️ এখান থেকে তোমার code লেখো
