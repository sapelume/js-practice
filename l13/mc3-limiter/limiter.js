/* ── Sapelume · l13/mc3-limiter ──────────────────────────
   কাজ: Mini code (extra): অনুরোধের সীমা
   কী করবে: Server-এর একটা আসল কৌশল, closure দিয়ে: makeLimiter(max) একটা
   function allow() return করে; প্রথম max বার true, তারপর সবসময় false। দুটো
   limiter আলাদা।
   ধাপ:
     1. বাইরে let used = 0;
     2. ভেতরে: used < max হলে বাড়াও আর true।
     3. Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// makeLimiter(max)
