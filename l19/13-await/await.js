/* ── Sapelume · l19/13-await ─────────────────────────────
   কাজ: then থেকে await
   কী করবে: orderTotal(id) আবার লেখো, এবার async/await দিয়ে: user → order →
   মোট। user না থাকলে Promise reject (ভুলটা যেমন আছে তেমন উপরে যাক)।
   ধাপ:
     1. async function orderTotal(id) {
     2. const user = await getUser(id);
     3. const list = await getOrders(user.id);
     4. return list.reduce(...): list-এর প্রতিটা order { item, price } object,
     তাই price যোগ করো (পুরো object নয়)।
     5. module.exports = { … } দিয়ে function বাইরে দাও (test সেটা require
     করে)।
     6. npm run test:l19।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const users = { 1: { id: 1, name: "রিনা" }, 2: { id: 2, name: "করিম" } };
const orders = { 1: [{ item: "চাল", price: 160 }, { item: "ডাল", price: 120 }], 2: [] };

function getUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (users[id]) resolve(users[id]);
      else reject(new Error(`user ${id} পাওয়া যায়নি`));
    }, 20);
  });
}

function getOrders(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(orders[userId] ?? []), 20);
  });
}

// ✏️ এখান থেকে তোমার code লেখো
// orderTotal(id): এবার async/await দিয়ে

module.exports = {};
