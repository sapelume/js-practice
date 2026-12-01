/* ── Sapelume · l19/debug-1 ──────────────────────────────
   কাজ: Debug 1: async-এর তিন ফাঁদ
   কী করবে: totalBill(id) দেয় NaN; allNames(ids) দেয় []; safeTotal(9)
   error-এ program ভাঙে, 0 দেওয়ার কথা। প্রতিটা function-এ একটা করে ভুল।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - কোন লাইনে Promise এসে বসে আছে, ফল নয়?
     - forEach কি অপেক্ষা করে?
     - try-এর ভেতরে await আছে?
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

async function totalBill(id) {
  const user = await getUser(id);
  const list = getOrders(user.id);
  return list.reduce((sum, o) => sum + o.price, 0);
}

async function allNames(ids) {
  const out = [];
  ids.forEach(async (id) => out.push((await getUser(id)).name));
  return out;
}

async function safeTotal(id) {
  try {
    return totalBill(id);
  } catch {
    return 0;
  }
}

module.exports = { totalBill, allNames, safeTotal };
