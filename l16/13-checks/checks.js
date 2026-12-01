/* ── Sapelume · l16/13-checks ────────────────────────────
   কাজ: হ্যাঁ না প্রশ্ন
   কী করবে: দুটো function: anyUrgent(tasks): অন্তত একটা high priority আর
   শেষ-না-হওয়া কাজ আছে কি না; allDone(tasks): সব শেষ কি না, কিন্তু খালি
   তালিকায় false (কিছুই নেই, তাই "সব শেষ" বলবে না)।
   ধাপ:
     1. tasks.some((t) => …)
     2. tasks.length > 0 && tasks.every((t) => t.done)
     3. npm run test:l16 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l16
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// anyUrgent(tasks), allDone(tasks)
