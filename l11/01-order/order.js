/* ── Sapelume · l11/01-order ─────────────────────────────
   কাজ: প্রথম সিদ্ধান্ত: অর্ডার নেব কি না
   কী করবে: বক্স শূন্যের বেশি হলে "অর্ডার নেওয়া হলো", নইলে "বক্সের সংখ্যা
   ঠিক নয়"।
   ধাপ:
     1. উপরে const boxes = input("boxes", 3); দেওয়া আছে। input একটা দেওয়া
     helper: test এটা দিয়ে নানা value পাঠায়। এই লাইনের গঠন বদলাবে না; শুধু
     2. if (boxes > 0) { … } else { … } লেখো। বার্তা expected টেবিল থেকে copy
     করে বসাও: এক অক্ষর আলাদা হলেও test লাল হয়।
     3. node l11/01-order/order.js চালাও; input("boxes", 3)-এর 3 বদলে নিজে -3,
     0 দিয়েও দেখো (বদলে save করে আবার চালাও)।
     4. npm run test:l11 | grep 01-order: পুরো lesson-এর test চলে, বাকি কাজ এখন
     লাল থাকবে; grep শুধু এই কাজের লাইন দেখায়। ✔ ঠিক, ✖ ভুল (ভুল হলে | grep …
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const boxes = input("boxes", 3);

// এখানে if / else

// ✏️ এখান থেকে তোমার code লেখো
