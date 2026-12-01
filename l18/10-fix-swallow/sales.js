/* ── Sapelume · l18/10-fix-swallow ───────────────────────
   কাজ: চুপ করানো error
   কী করবে: আজকের বিক্রি দেখায় 0 টাকা, কোনো error ছাড়া। আসলে বিক্রি হয়েছে।
   খালি catch সরিয়ে আসল ভুল খুঁজে ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - খালি catch (e) {} মুছে দাও (try সহ), চালাও।
     - এবার আসল error দেখা যাবে; ঠিক করো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const orders = [
  { item: "চা", qty: 2, price: 15 },
  { item: "সিঙ্গারা", qty: 4, price: 10 },
  { item: "পুরি", qty: 3, price: 5 },
];

function priceOf(order) {
  return order.qty * order.price;
}

let total = 0;
try {
  for (const o of orders) {
    total += priceof(o);
  }
} catch (e) {}
console.log(`আজকের বিক্রি: ${total} টাকা`);
