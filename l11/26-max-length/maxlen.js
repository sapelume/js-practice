/* ── Sapelume · l11/26-max-length ────────────────────────
   কাজ: চতুর্থ নিয়ম: খুব লম্বা title নয়
   কী করবে: 25-validate-এর তিন নিয়ম, সাথে title 60 অক্ষরের বেশি হলে title 60
   অক্ষরের মধ্যে রাখো।
   ধাপ:
     1. আগের তিন guard।
     2. চতুর্থ guard: title.length > 60।
     3. npm run test:l11 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const newTitle = input("title", "বাজার থেকে মুরগি আনা");
const newPriority = input("priority", "high");

// ✏️ এখান থেকে তোমার code লেখো
