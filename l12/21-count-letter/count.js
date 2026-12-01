/* ── Sapelume · l12/21-count-letter ──────────────────────
   কাজ: একটা অক্ষর কতবার
   কী করবে: text-এ letter কতবার আছে: <সংখ্যা> বার।
   ধাপ:
     1. let count = 0;
     2. for (const ch of text) { if (ch === letter) count++; }
     3. Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const text = input("text", "banana");
const letter = input("letter", "a");

// ✏️ এখান থেকে তোমার code লেখো
