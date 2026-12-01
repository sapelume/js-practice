/* ── Sapelume · l13/project-converter ────────────────────
   কাজ: Bonus project (ঐচ্ছিক): একক বদলানোর tool
   কী করবে: রিনার ভাই বিদেশে থাকে; দাম ডলারে, ওজন পাউন্ডে, তাপমাত্রা
   ফারেনহাইটে বোঝে। একটা converter বানাও (দর অনুশীলনের জন্য ধরা, আজকের
   বাজারদর নয়)।
   ধাপ:
     1. আগে বাংলায় ধাপ।
     2. দুই ঘর round-এর জন্য একটা ছোট helper: const round2 = (n) =>
     Math.round(n * 100) / 100;
     3. প্রতিটা function আলাদা test করো (watch mode)।
     4. শেষে টেবিল। Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const value = input("value", 5);

// এখানে converter-এর function-গুলো

// ✏️ এখান থেকে তোমার code লেখো
