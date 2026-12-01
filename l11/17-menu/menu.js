/* ── Sapelume · l11/17-menu ──────────────────────────────
   কাজ: সাপ্তাহিক মেনু, switch দিয়ে
   কী করবে: শনি: খিচুড়ি, রবি: মুরগি ভাত, সোম: মাছ ভাত, বাকি দিন: ডাল ভাত
   (default)।
   ধাপ:
     1. switch (day) { case "শনি": … break; … default: … }
     2. প্রতিটা case-এর শেষে break।
     3. npm run test:l11 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const day = input("day", "সোম");

// ✏️ এখান থেকে তোমার code লেখো
