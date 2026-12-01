/* ── Sapelume · l11/05-bag ───────────────────────────────
   কাজ: কোন ব্যাগ? (তিন পথ আর জাল)
   কী করবে: 1–3 বক্স: ছোট ব্যাগ; 4–8: মাঝারি ব্যাগ; 9 বা বেশি: বড় ঝুড়ি;
   1-এর কম: বক্সের সংখ্যা ঠিক নয়।
   ধাপ:
     1. বড় থেকে ছোট ক্রমে if … else if … else if … else।
     2. কিনারের value-গুলো (0, 1, 3, 4, 8, 9) একটা একটা করে input("boxes",
     …)-এর দ্বিতীয় value-তে বসিয়ে চালাও: node l11/05-bag/bag.js।
     3. npm run test:l11 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const boxes = input("boxes", 6);

// ✏️ এখান থেকে তোমার code লেখো
