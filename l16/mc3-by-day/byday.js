/* ── Sapelume · l16/mc3-by-day ───────────────────────────
   কাজ: Mini code: দিন ধরে বিক্রি
   কী করবে: salesByDay(orders): প্রতিটা অর্ডারে date ("2026-12-01"), qty,
   price।
   ধাপ:
     1. Map-এ map.set(date, (map.get(date) ?? 0) + o.qty * o.price) (o প্রতিটা
     অর্ডার)।
     2. [...map].toSorted((a, b) => a[0].localeCompare(b[0])): জোড়ার প্রথম ঘর
     (a[0]) তারিখ।
     3. npm run test:l16 চালাও।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l16
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// salesByDay(orders)
