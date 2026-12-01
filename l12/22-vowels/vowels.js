/* ── Sapelume · l12/22-vowels ────────────────────────────
   কাজ: কয়টা vowel
   কী করবে: word-এ কয়টা vowel (a e i o u, বড়-ছোট হাত দুটোই): vowel:
   <সংখ্যা>।
   ধাপ:
     1. আগে toLowerCase()।
     2. প্রতিটা অক্ষরে "aeiou".includes(ch)।
     3. Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const word = input("word", "Sapelume");

// ✏️ এখান থেকে তোমার code লেখো
