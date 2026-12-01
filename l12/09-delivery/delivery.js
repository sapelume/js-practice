/* ── Sapelume · l12/09-delivery ──────────────────────────
   কাজ: বাদ আর থামা: continue, break
   কী করবে: 1 থেকে n বক্স ডেলিভারি। skip নম্বর বাদ (continue), stop নম্বরে
   পৌঁছালে পুরো কাজ শেষ (break), ওই বক্সও যাবে না। বাকিগুলো বক্স <নম্বর>।
   ধাপ:
     1. for loop।
     2. ভেতরে আগে if (i === skip) continue;
     3. তারপর if (i === stop) break;
     4. তারপর দেখাও। Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const n = input("n", 10);
const skip = input("skip", 4);
const stop = input("stop", 7);

// ✏️ এখান থেকে তোমার code লেখো
