/* ── Sapelume · l11/25-validate ──────────────────────────
   কাজ: নতুন কাজের যাচাই: title আর priority
   কী করবে: Guide-এর তিন
   ধাপ:
     1. const title = newTitle.trim();
     2. তিনটা guard, Guide-এর বার্তা হুবহু।
     3. শেষে template literal দিয়ে "যোগ হলো"।
     4. npm run test:l11 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const newTitle = input("title", "বাজার থেকে মুরগি আনা");
const newPriority = input("priority", "high");

// ✏️ এখান থেকে তোমার code লেখো
