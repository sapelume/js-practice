// নকল database: উত্তর আসে একটু পরে (error-first callback)
const users = { 1: { id: 1, name: "রিনা" }, 2: { id: 2, name: "করিম" } };
const orders = { 1: [{ item: "চাল", price: 160 }, { item: "ডাল", price: 120 }], 2: [] };

function getUser(id, callback) {
  setTimeout(() => {
    if (!users[id]) callback(new Error(`user ${id} পাওয়া যায়নি`));
    else callback(null, users[id]);
  }, 50);
}

function getOrders(userId, callback) {
  setTimeout(() => callback(null, orders[userId] ?? []), 50);
}

module.exports = { getUser, getOrders };
