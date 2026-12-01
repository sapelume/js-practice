/* ── Sapelume · l19/10-fix-then ──────────────────────────
   কাজ: then-এর সারি ভাঙা
   কী করবে: orderTotal(id): user-এর order-এর মোট দাম (Promise)। user না থাকলে
   "ভুল: <message>" দিয়ে resolve। এখন TypeError আসে, আর ভুল user-এ সামলানো
   নেই।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - প্রথম then কী return করছে?
     - পরের then আগেরটার return পায়।
     - শেষে .catch((error) => ভুল: ${error.message})।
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

function orderTotal(id) {
  return getUser(id)
    .then((user) => {
      getOrders(user.id);
    })
    .then((list) => list.reduce((sum, o) => sum + o.price, 0));
}

module.exports = { orderTotal };
