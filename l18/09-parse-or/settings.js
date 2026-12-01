/* ── Sapelume · l18/09-parse-or ──────────────────────────
   কাজ: ভাঙা JSON-এ জাল
   কী করবে: parseOr(text, fallback): JSON.parse(text) সফল হলে ফল; ভাঙা JSON
   হলে (SyntaxError) fallback। অন্য কোনো error হলে আবার throw।
   ধাপ:
     1. try { return JSON.parse(text); }
     2. catch (error) { if (error instanceof SyntaxError) return fallback;
     throw error; }
     3. খালি catch নয়!
     4. npm run test:l18।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// parseOr(text, fallback)
