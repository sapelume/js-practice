/* ── Sapelume · l18/05-throw-price ───────────────────────
   কাজ: ভুল দামে লাল বাতি
   কী করবে: setPrice(item, price): price ধনাত্মক সংখ্যা হলে item.price বসিয়ে
   item return করে; না হলে throw new Error(দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম
   ${price})।
   ধাপ:
     1. function-এর শুরুতে যাচাই: typeof price !== "number" || !(price > 0)।
     2. ভুল হলে throw new Error(...), message-এ পাওয়া value।
     3. যাচাই পার হলে বসাও, return করো।
     4. npm run test:l18।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// setPrice(item, price)
