/* ── Sapelume · l19/14-fix-await ─────────────────────────
   কাজ: Promise { <pending> }
   কী করবে: দুটো function-এ await-এর ভুল: summary(1) দেয় undefined:
   undefinedটা order, আর names([1, 2]) দেয় []। ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - summary: কোন লাইনগুলো Promise return করে? সামনে কী লাগবে?
     - names: forEach কি await-এর অপেক্ষা করে?
     - for (const id of ids) { … await … }।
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

async function summary(id) {
  const user = getUser(id);
  const list = getOrders(user.id);
  return `${user.name}: ${list.length}টা order`;
}

async function names(ids) {
  const out = [];
  ids.forEach(async (id) => {
    const user = await getUser(id);
    out.push(user.name);
  });
  return out;
}

module.exports = { summary, names };
