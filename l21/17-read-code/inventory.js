const STOCK = new Map([
  ["চাল", { price: 80, qty: 20 }],
  ["ডাল", { price: 120, qty: 3 }],
  ["তেল", { price: 190, qty: 0 }],
]);

const LOW = 5;

function sell(name, qty) {
  const item = STOCK.get(name);
  if (!item) return { ok: false, reason: "নেই" };
  if (item.qty < qty) return { ok: false, reason: "কম" };
  item.qty -= qty;
  return { ok: true, left: item.qty, total: item.price * qty };
}

function lowStock() {
  return [...STOCK].filter(([, item]) => item.qty < LOW).map(([name]) => name);
}

module.exports = { sell, lowStock };
