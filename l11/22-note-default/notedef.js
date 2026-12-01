/* ── Sapelume · l11/22-note-default ──────────────────────
   কাজ: নোট থাকলে পরিষ্কার, না থাকলে বিকল্প
   কী করবে: নোট null হতে পারে। এক লাইনে: থাকলে trim করা নোট, না থাকলে কোনো
   নোট নেই। ?. আর ?? দুটোই লাগবে।
   ধাপ:
     1. const shown = note?.trim() ?? "কোনো নোট নেই";
     2. console.log(shown); দিয়ে দেখাও।
     3. npm run test:l11 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const note = input("note", null);

// ✏️ এখান থেকে তোমার code লেখো
