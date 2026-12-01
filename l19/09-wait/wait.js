/* ── Sapelume · l19/09-wait ──────────────────────────────
   কাজ: প্রথম Promise
   কী করবে: wait(ms): ms পরে resolve হওয়া Promise। later(value, ms): ms পরে
   value দিয়ে resolve।
   ধাপ:
     1. return new Promise((resolve) => { … })
     2. ভেতরে setTimeout(resolve, ms)।
     3. later-এ setTimeout(() => resolve(value), ms)।
     4. module.exports = { … } দিয়ে function বাইরে দাও (test সেটা require
     করে)।
     5. npm run test:l19।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// wait(ms), later(value, ms)

module.exports = {};
