/* ── Sapelume · l11/13-guard ─────────────────────────────
   কাজ: দারোয়ান বসাও: guard
   কী করবে: নাম খালি হলে নাম দিতে হবে; বক্স 1–20-এর বাইরে হলে বক্স এক থেকে
   বিশের মধ্যে হতে হবে। দুটোই console.error দিয়ে, তারপর process.exit(1)।
   ধাপ:
     1. প্রতিটা ভুলের জন্য আলাদা if, উপরে।
     2. ভেতরে console.error(…) আর process.exit(1)।
     3. সবার নিচে, if ছাড়া, "অর্ডার নেওয়া হলো"।
     4. node l11/13-guard/guard.js চালিয়ে তারপর echo $? দিয়ে exit code দেখো।
     শেষে npm run test:l11।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const name = input("name", "সুমি আপা");
const boxes = input("boxes", 2);

// ✏️ এখান থেকে তোমার code লেখো
