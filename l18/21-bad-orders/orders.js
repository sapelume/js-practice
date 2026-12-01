/* ── Sapelume · l18/21-bad-orders ────────────────────────
   কাজ: console.table দিয়ে খোঁজা
   কী করবে: badOrders(orders): যেসব order-এ total আর price × qty মেলে না,
   তাদের id-এর array। আগে console.table(orders) দিয়ে নমুনাটা দেখো, চোখে
   কোনটা ধরা পড়ে।
   ধাপ:
     1. orders.js-এর নমুনা orders-এর নিচে console.table(orders); লিখে node
     l18/21-bad-orders/orders.js চালাও।
     2. filter দিয়ে মেলে না এমনগুলো, তারপর map দিয়ে id।
     3. test-এর আগে console.table মুছে দিতে পারো।
     4. npm run test:l18।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const orders = [
  { id: 1, item: "চা", price: 15, qty: 2, total: 30 },
  { id: 2, item: "সিঙ্গারা", price: 10, qty: 4, total: 40 },
  { id: 3, item: "পুরি", price: 5, qty: 3, total: 20 },
  { id: 4, item: "পরোটা", price: 12, qty: 2, total: 24 },
  { id: 5, item: "ডিম", price: 20, qty: 1, total: 2 },
];

// badOrders(orders)
