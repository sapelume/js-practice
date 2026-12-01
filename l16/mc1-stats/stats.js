/* ── Sapelume · l16/mc1-stats ────────────────────────────
   কাজ: Mini code: কাজের হিসাব
   কী করবে: stats(tasks): { total, done, pending, percent }; percent হলো
   শেষের শতাংশ, Math.round; খালি তালিকায় percent 0।
   ধাপ:
     1. done গুনতে filter(…).length। শেষে return { total, done, pending,
     percent }: { done } মানে { done: done }।
     2. শতাংশ: Math.round((done / total) * 100)। খালি তালিকায় total 0, তাই 0
     দিয়ে ভাগ হয়ে NaN আসে; আগে total === 0 দেখে percent 0 দাও।
     3. npm run test:l16 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l16
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// stats(tasks)
