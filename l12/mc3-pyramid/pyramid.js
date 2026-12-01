/* ── Sapelume · l12/mc3-pyramid ──────────────────────────
   কাজ: Mini code: পিরামিড
   কী করবে: rows সারির পিরামিড: প্রতিটা সারির আগে space, তারপর বিজোড় সংখ্যক
   * (1, 3, 5 …)। যেমন rows = 3: *, *, ***।
   ধাপ:
     1. প্রতিটা সারিতে আগে rows - row টা space।
     2. তারপর 2 * row - 1 টা *।
     3. দুটো ভেতরের loop।
     4. Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const rows = input("rows", 3);

// ✏️ এখান থেকে তোমার code লেখো
