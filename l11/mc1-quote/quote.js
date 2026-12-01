/* ── Sapelume · l11/mc1-quote ────────────────────────────
   কাজ: Mini code: অর্ডারের খসড়া
   কী করবে: বক্স, দূরত্ব আর নোট থেকে তিন লাইনের খসড়া: ব্যাগ (else if),
   ডেলিভারি (else if: ≤2 কিমি 30, ≤5 কিমি 50, ≤10 কিমি 80, বেশি হলে "হয়
   না"), নোট (?. আর ??)।
   ধাপ:
     1. ব্যাগের নিয়ম Topic 2-এর মতো (বক্স ≥1 ধরে নাও)।
     2. ডেলিভারির জন্য একটা variable-এ লেখা রাখো ("30 টাকা" বা "হয় না")।
     3. নোট: note?.trim() ?? "কোনো নোট নেই"।
     4. Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const boxes = input("boxes", 2);
const km = input("km", 1);
const note = input("note", null);

// ✏️ এখান থেকে তোমার code লেখো
